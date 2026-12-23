<?php

use Illuminate\Http\Client\Factory;
use Illuminate\Support\Facades\Http;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    $this->withoutVite();
    $this->travelTo('2026-12-21 12:00:00');
    Http::preventStrayRequests();
    Http::fake(['*' => Http::response(['date' => '2026-12-21', 'aed' => ['usd' => 0.2723, 'sar' => 1.0242, 'pkr' => 75.5, 'eur' => 0.2549]])]);
});

test('the pricing page gives the first month free and takes 30% off a month and 50% off a year while the offer runs', function () {
    $this->get(route('pricing'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Pricing')
            ->has('pricing.plans', 4)
            ->where('pricing.plans.0.monthly', ['full' => 999, 'now' => 699])
            ->where('pricing.plans.0.yearly', ['full' => 11988, 'now' => 5994, 'perMonth' => 500])
            ->where('pricing.plans.3.monthly', ['full' => 10000, 'now' => 7000])
            ->where('pricing.offer.daysLeft', 20)
            ->where('pricing.freeMonths', 1)
            ->where('pricing.exchange.rates.PKR', 75.5))
        ->assertSee('"price":699,"priceCurrency":"AED"', false)
        ->assertSee('"validThrough":"2027-01-10"', false);
});

test('the offer lasts through 10 January in Dubai and ends by itself', function () {
    $this->travelTo('2027-01-10 19:59:00'); // 23:59 in Dubai
    $this->get(route('pricing'))->assertInertia(fn (Assert $page) => $page->where('pricing.offer.daysLeft', 0));

    $this->travelTo('2027-01-10 20:01:00'); // 00:01 on the 11th in Dubai
    $this->get(route('pricing'))->assertInertia(fn (Assert $page) => $page
        ->where('pricing.offer', null)
        ->where('pricing.plans.0.monthly', ['full' => 999, 'now' => 999])
        ->where('pricing.plans.0.yearly', ['full' => 11988, 'now' => 9990, 'perMonth' => 833]));
});

test('the exchange rates are kept for a few hours, then asked for again', function () {
    $this->get(route('pricing'));
    $this->get(route('pricing'));
    Http::assertSentCount(1);

    $this->travel(7)->hours();
    $this->get(route('pricing'));
    Http::assertSentCount(2);
});

test('the page still has rates when they cannot be fetched or cannot be right', function (mixed $answer, int $status) {
    Http::swap(new Factory);
    Http::fake(['*' => Http::response($answer, $status)]);

    $this->get(route('pricing'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->where('pricing.exchange', config('estatecamp.pricing.fallback_rates')));
})->with([
    'no answer' => ['', 500],
    'a rate far off' => [['date' => '2026-12-21', 'aed' => ['usd' => 27, 'sar' => 1.02, 'pkr' => 75, 'eur' => 0.25]], 200],
    'a rate missing' => [['date' => '2026-12-21', 'aed' => ['usd' => 0.27]], 200],
]);

test('the summary written for AI assistants gives the same prices as the pricing page', function () {
    $summary = file_get_contents(public_path('llms.txt'));

    foreach (config('estatecamp.pricing.plans') as $plan) {
        expect($summary)->toContain(sprintf('- %s: AED %s a month,', $plan['name'], number_format($plan['monthly'])));
    }
});
