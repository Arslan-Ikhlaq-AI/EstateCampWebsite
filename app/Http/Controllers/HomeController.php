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
        ])->withViewData('seo', [
            'title' => $seo['title'],
            'description' => $seo['description'],
            'url' => $url,
            'image' => url($seo['image']),
            'structuredData' => $this->structuredData($url, $seo),
        ]);
    }

    /**
     * What EstateCamp is, as schema.org data: the company, the website and the software.
     *
     * @param  array{title: string, description: string, image: string, logo: string}  $seo
     * @return array<string, mixed>
     */
    private function structuredData(string $url, array $seo): array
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
            ],
        ];
    }
}
