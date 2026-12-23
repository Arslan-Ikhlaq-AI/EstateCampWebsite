<?php

namespace App\Http\Controllers;

use App\Pricing\ExchangeRates;
use App\Pricing\PriceList;
use Inertia\Inertia;
use Inertia\Response;

/**
 * The pricing page: the plans, what each includes and costs today, the offer
 * while it runs, and the day's exchange rates for the other currencies.
 */
class PricingController extends Controller
{
    /**
     * Show the pricing page.
     */
    public function __invoke(PriceList $priceList, ExchangeRates $exchangeRates): Response
    {
        $meta = config('estatecamp.pricing.seo');
        $plans = $priceList->plans();
        $offer = $priceList->offer();

        return Inertia::render('Pricing', [
            // The page's own <Head> writes these; the root template repeats them when the page is not drawn on the server.
            'meta' => $meta,
            'pricing' => [
                'plans' => $plans,
                'offer' => $offer,
                'yearlyMonths' => config('estatecamp.pricing.yearly_months'),
                'freeMonths' => config('estatecamp.pricing.free_months'),
                'exchange' => $exchangeRates->latest(),
            ],
        ])->withViewData('seo', [
            ...$meta,
            'url' => route('pricing'),
            'image' => url(config('estatecamp.seo.image')),
            'structuredData' => $this->structuredData($plans, $offer),
        ]);
    }

    /**
     * The plans and what they cost a month today, as schema.org data.
     *
     * @param  list<array<string, mixed>>  $plans
     * @param  array{endsOn: string}|null  $offer
     * @return array<string, mixed>
     */
    private function structuredData(array $plans, ?array $offer): array
    {
        return [
            '@context' => 'https://schema.org',
            '@type' => 'SoftwareApplication',
            '@id' => rtrim(route('home'), '/').'/#software',
            'name' => config('app.name'),
            'applicationCategory' => 'BusinessApplication',
            'operatingSystem' => 'Web',
            'offers' => array_map(fn (array $plan): array => [
                '@type' => 'Offer',
                'name' => $plan['name'],
                'url' => route('pricing'),
                'priceSpecification' => [
                    '@type' => 'UnitPriceSpecification',
                    'price' => $plan['monthly']['now'],
                    'priceCurrency' => 'AED',
                    'unitCode' => 'MON',
                    'valueAddedTaxIncluded' => false,
                    ...($offer ? ['validThrough' => $offer['endsOn']] : []),
                ],
            ], $plans),
        ];
    }
}
