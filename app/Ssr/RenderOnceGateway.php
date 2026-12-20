<?php

namespace App\Ssr;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Process;
use Illuminate\Support\Str;
use Inertia\Ssr\BundleDetector;
use Inertia\Ssr\Gateway;
use Inertia\Ssr\Response;
use Throwable;

/**
 * Draws pages as full HTML on hosting that cannot keep the Inertia SSR
 * server running: Node draws a page once (`node bootstrap/ssr/ssr.js --once`)
 * and the result is kept, so every later visit is served from the cache.
 * When Node cannot draw it, the page is drawn in the browser as before.
 */
class RenderOnceGateway implements Gateway
{
    /**
     * How Node is started. Shared hosting caps the memory a web process may
     * reserve far below the 10 GB of address space Node's WebAssembly asks
     * for by default, and Node then stops with "Cannot allocate Wasm memory";
     * with this switch (Node 20.15 and 22.2 onwards) it asks only for what it uses.
     */
    private const NODE_SWITCHES = ['--disable-wasm-trap-handler'];

    /**
     * How long Node may take to draw one page, in seconds.
     */
    private const TIMEOUT_SECONDS = 20;

    /**
     * How long to wait before asking Node again after it failed, in seconds.
     */
    private const RETRY_AFTER_SECONDS = 60;

    /**
     * Draw the page, or return null to leave it to the browser.
     *
     * @param  array<string, mixed>  $page
     */
    public function dispatch(array $page): ?Response
    {
        if (! config('inertia.ssr.enabled', true) || ! $this->isDrawnOnServer($page)) {
            return null;
        }

        $bundle = (new BundleDetector)->detect();

        if ($bundle === null) {
            return null;
        }

        $html = $this->drawnPage($page, $bundle);

        if ($html === null) {
            return null;
        }

        return new Response($html['head'], $this->withPageData($html['body'], $page));
    }

    /**
     * Whether this page is one to draw on the server: the admin panel is
     * left to the browser, since only the team opens it and its figures
     * change from one visit to the next.
     *
     * @param  array<string, mixed>  $page
     */
    private function isDrawnOnServer(array $page): bool
    {
        return ! Str::is(config('inertia.ssr.except', []), (string) ($page['component'] ?? ''));
    }

    /**
     * The page's HTML from the cache, drawing it first when it is not there.
     *
     * @param  array<string, mixed>  $page
     * @return array{head: string, body: string}|null
     */
    private function drawnPage(array $page, string $bundle): ?array
    {
        $key = $this->cacheKey($page, $bundle);

        if (is_array($html = Cache::get($key))) {
            return $html;
        }

        if (Cache::has($key.':failed')) {
            return null;
        }

        // One visitor at a time has the page drawn; anyone arriving meanwhile gets it drawn in the browser.
        $lock = Cache::lock($key.':drawing', self::TIMEOUT_SECONDS + 5);

        if (! $lock->get()) {
            return null;
        }

        try {
            $html = $this->draw($page, $bundle);
        } catch (Throwable $exception) {
            Log::warning('The page could not be drawn on the server: '.$exception->getMessage());

            $html = null;
        } finally {
            $lock->release();
        }

        if ($html === null) {
            Cache::put($key.':failed', true, self::RETRY_AFTER_SECONDS);

            return null;
        }

        Cache::forever($key, $html);

        return $html;
    }

    /**
     * Have Node draw the page.
     *
     * @param  array<string, mixed>  $page
     * @return array{head: string, body: string}|null
     */
    private function draw(array $page, string $bundle): ?array
    {
        $result = Process::path(base_path())
            ->timeout(self::TIMEOUT_SECONDS)
            ->input(json_encode($page, JSON_THROW_ON_ERROR))
            ->run([config('inertia.ssr.node', 'node'), ...self::NODE_SWITCHES, $bundle, '--once']);

        if ($result->failed()) {
            Log::warning('The page could not be drawn on the server: '.Str::limit(trim($result->errorOutput()), 500));

            return null;
        }

        $html = json_decode($result->output(), true);

        if (! is_array($html) || ! is_string($html['body'] ?? null) || $html['body'] === '') {
            return null;
        }

        return [
            'head' => implode("\n", (array) ($html['head'] ?? [])),
            'body' => $html['body'],
        ];
    }

    /**
     * What a drawn page is kept under: the build it came from and everything
     * the page shows. The address is left out, so a visit with a query
     * string (an ad click, a shared link) reuses the same drawn page.
     *
     * @param  array<string, mixed>  $page
     */
    private function cacheKey(array $page, string $bundle): string
    {
        return 'ssr:'.hash('xxh128', json_encode([
            filemtime($bundle),
            filesize($bundle),
            $page['component'] ?? null,
            $page['props'] ?? null,
            $page['version'] ?? null,
        ], JSON_THROW_ON_ERROR));
    }

    /**
     * Give the kept HTML this visit's own page data (its address above all),
     * which the browser reads from the root element's data-page attribute.
     *
     * @param  array<string, mixed>  $page
     */
    private function withPageData(string $body, array $page): string
    {
        $attribute = 'data-page="';
        $start = strpos($body, $attribute);

        if ($start === false) {
            return $body;
        }

        $start += strlen($attribute);
        $end = strpos($body, '"', $start);

        if ($end === false) {
            return $body;
        }

        return substr_replace($body, e(json_encode($page, JSON_THROW_ON_ERROR)), $start, $end - $start);
    }
}
