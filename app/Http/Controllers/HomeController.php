<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

/**
 * The home page, with how it is named and described to search engines,
 * AI assistants and the cards shown when its link is shared.
 */
class HomeController extends Controller
{
    /**
     * Show the home page.
     */
    public function __invoke(): Response
    {
        $seo = config('estatecamp.seo');
        $url = rtrim(route('home'), '/').'/';

        return Inertia::render('Home', [
            // The page's own <Head> writes these; the root template repeats them when the page is not drawn on the server.
            'meta' => [
                'title' => $seo['title'],
                'description' => $seo['description'],
            ],
            'freeMonths' => (int) config('estatecamp.pricing.free_months'),
        ])->withViewData('seo', [
            'title' => $seo['title'],
            'description' => $seo['description'],
            'url' => $url,
            'image' => url($seo['image']),
            'structuredData' => $this->structuredData($url, $seo, self::walkthrough()),
        ]);
    }

    /**
     * The "How to use" video, or null when it has no address: where it
     * plays, its poster and its length. `embedUrl` is the address of
     * YouTube's, Vimeo's or Google Drive's own player for a link to one of
     * theirs, and null for a video file.
     *
     * @return array{url: string, embedUrl: ?string, poster: string, seconds: int, published: string}|null
     */
    public static function walkthrough(): ?array
    {
        $video = config('estatecamp.walkthrough');
        $url = trim((string) $video['url']);

        if ($url === '') {
            return null;
        }

        return [
            'url' => $url,
            'embedUrl' => self::embedUrlOf($url),
            'poster' => $video['poster'],
            'seconds' => (int) $video['seconds'],
            'published' => $video['published'],
        ];
    }

    /**
     * The address of the player for a YouTube, Vimeo or Google Drive link,
     * or null when `$url` is not one of theirs.
     */
    private static function embedUrlOf(string $url): ?string
    {
        $players = [
            '~^https?://(?:www\.|m\.)?youtube\.com/(?:watch\?(?:.*&)?v=|embed/|shorts/|live/)([\w-]{6,})~i' => 'https://www.youtube-nocookie.com/embed/%s?rel=0&modestbranding=1',
            '~^https?://youtu\.be/([\w-]{6,})~i' => 'https://www.youtube-nocookie.com/embed/%s?rel=0&modestbranding=1',
            '~^https?://(?:www\.)?youtube-nocookie\.com/embed/([\w-]{6,})~i' => 'https://www.youtube-nocookie.com/embed/%s?rel=0&modestbranding=1',
            '~^https?://(?:www\.|player\.)?vimeo\.com/(?:video/)?(\d+)~i' => 'https://player.vimeo.com/video/%s',
            '~^https?://drive\.google\.com/(?:file/d/|open\?id=)([\w-]+)~i' => 'https://drive.google.com/file/d/%s/preview',
        ];

        foreach ($players as $pattern => $player) {
            if (preg_match($pattern, $url, $match) === 1) {
                return sprintf($player, $match[1]);
            }
        }

        return null;
    }

    /**
     * The "How to use" video as schema.org data.
     *
     * @param  array{url: string, embedUrl: ?string, poster: string, seconds: int, published: string}  $video
     * @return array<string, mixed>
     */
    private function videoData(string $url, array $video): array
    {
        return array_filter([
            '@type' => 'VideoObject',
            '@id' => $url.'#video',
            'name' => 'How EstateCamp works',
            'description' => 'How to use EstateCamp, from setting up a company to the payment sheet, contracts, renewals, maintenance, quotations, reports, team chat and ECScout AI.',
            'thumbnailUrl' => url($video['poster']),
            'uploadDate' => $video['published'],
            'duration' => sprintf('PT%dM%dS', intdiv($video['seconds'], 60), $video['seconds'] % 60),
            'contentUrl' => $video['embedUrl'] === null ? url($video['url']) : null,
            'embedUrl' => $video['embedUrl'],
            'inLanguage' => 'en',
            'publisher' => ['@id' => $url.'#organization'],
        ], fn (mixed $value) => $value !== null);
    }

    /**
     * What EstateCamp is, as schema.org data: the company, the website, the
     * software and, when there is one, the video on how to use it.
     *
     * @param  array{title: string, description: string, image: string, logo: string}  $seo
     * @param  array<string, mixed>|null  $walkthrough
     * @return array<string, mixed>
     */
    private function structuredData(string $url, array $seo, ?array $walkthrough): array
    {
        $name = config('app.name');

        return [
            '@context' => 'https://schema.org',
            '@graph' => [
                [
                    '@type' => 'Organization',
                    '@id' => $url.'#organization',
                    'name' => $name,
                    'url' => $url,
                    'logo' => url($seo['logo']),
                    'email' => config('estatecamp.contact.email'),
                    'contactPoint' => [
                        ['@type' => 'ContactPoint', 'contactType' => 'sales', 'email' => config('estatecamp.contact.email'), 'availableLanguage' => ['English', 'Arabic']],
                        ['@type' => 'ContactPoint', 'contactType' => 'customer support', 'email' => config('estatecamp.contact.support'), 'availableLanguage' => ['English', 'Arabic']],
                    ],
                ],
                [
                    '@type' => 'WebSite',
                    '@id' => $url.'#website',
                    'name' => $name,
                    'url' => $url,
                    'description' => $seo['description'],
                    'inLanguage' => 'en',
                    'publisher' => ['@id' => $url.'#organization'],
                ],
                [
                    '@type' => 'SoftwareApplication',
                    '@id' => $url.'#software',
                    'name' => $name,
                    'url' => $url,
                    'image' => url($seo['image']),
                    'description' => $seo['description'],
                    'applicationCategory' => 'BusinessApplication',
                    'applicationSubCategory' => 'Camp and property management software',
                    'operatingSystem' => 'Web',
                    'inLanguage' => ['en', 'ar'],
                    'featureList' => [
                        'Rooms and occupancy for worker camps, staff housing and properties',
                        'Contracts and renewals',
                        'Post-dated cheque tracking',
                        'Quotations',
                        'Payments and invoices',
                        'Team chat',
                        'ECScout AI assistant',
                        'MCP server for Claude, ChatGPT and other AI apps',
                        'Page-by-page permissions',
                        'Arabic and English',
                    ],
                    'publisher' => ['@id' => $url.'#organization'],
                ],
                ...($walkthrough === null ? [] : [$this->videoData($url, $walkthrough)]),
            ],
        ];
    }
}
