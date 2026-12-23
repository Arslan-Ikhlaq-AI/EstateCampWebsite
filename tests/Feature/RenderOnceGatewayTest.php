<?php

use App\Ssr\RenderOnceGateway;
use Illuminate\Process\PendingProcess;
use Illuminate\Support\Facades\Process;
use Inertia\Ssr\Gateway;

/**
 * What Node answers with once it has drawn a page.
 */
function drawnPage(): string
{
    return json_encode([
        'head' => ['<title inertia>Drawn on the server</title>'],
        'body' => '<div id="app" data-page="{&quot;url&quot;:&quot;/kept&quot;}"><h1>Drawn on the server</h1></div>',
    ]);
}

beforeEach(function () {
    $this->withoutVite();

    $this->bundle = tempnam(sys_get_temp_dir(), 'ssr');

    config([
        'inertia.ssr.enabled' => true,
        'inertia.ssr.driver' => 'process',
        'inertia.ssr.node' => '/usr/bin/node',
        'inertia.ssr.bundle' => $this->bundle,
    ]);

    app()->bind(Gateway::class, RenderOnceGateway::class);
});

afterEach(function () {
    @unlink($this->bundle);
});

test('the home page arrives drawn as full HTML, with this visit’s own page data', function () {
    Process::fake(['*' => Process::result(output: drawnPage())]);

    $this->get('/?utm_source=newsletter')
        ->assertOk()
        ->assertSee('<title inertia>Drawn on the server</title>', false)
        ->assertSee('<h1>Drawn on the server</h1>', false)
        ->assertSee('&quot;url&quot;:&quot;\/?utm_source=newsletter&quot;', false)
        ->assertDontSee('\/kept', false);

    Process::assertRan(fn (PendingProcess $process): bool => $process->command === ['/usr/bin/node', '--disable-wasm-trap-handler', $this->bundle, '--once']
        && json_decode($process->input, true)['component'] === 'Home');
});

test('a page is drawn once and kept for every later visit, whatever its query string', function () {
    Process::fake(['*' => Process::result(output: drawnPage())]);

    $this->get('/')->assertSee('<h1>Drawn on the server</h1>', false);
    $this->get('/')->assertSee('<h1>Drawn on the server</h1>', false);
    $this->get('/?fbclid=abc')->assertSee('<h1>Drawn on the server</h1>', false);

    Process::assertRanTimes(fn (): bool => true, 1);
});

test('when Node cannot draw the page it is drawn in the browser, and Node is not asked again straight away', function () {
    Process::fake(['*' => Process::result(errorOutput: 'node: not found', exitCode: 127)]);

    $this->get('/')
        ->assertOk()
        ->assertDontSee('Drawn on the server')
        ->assertSee('<div id="app" data-page=', false)
        ->assertSee('<title inertia>AI-powered camp &amp; property management · EstateCamp</title>', false);

    $this->get('/')->assertOk();

    Process::assertRanTimes(fn (): bool => true, 1);
});

test('the admin panel is left to the browser', function () {
    Process::fake(['*' => Process::result(output: drawnPage())]);

    $this->get(route('admin.login'))
        ->assertOk()
        ->assertSee('<div id="app" data-page=', false);

    Process::assertNothingRan();
});

test('nothing is drawn on the server while SSR is switched off', function () {
    config(['inertia.ssr.enabled' => false]);

    Process::fake(['*' => Process::result(output: drawnPage())]);

    $this->get('/')->assertOk()->assertDontSee('Drawn on the server');

    Process::assertNothingRan();
});
