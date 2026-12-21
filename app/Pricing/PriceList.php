<?php

namespace App\Pricing;

use Carbon\CarbonImmutable;

/**
 * The plans and what each costs today in dirhams, from config/estatecamp.php:
 * the full price, and the price now while the offer runs.
 */
class PriceList
{
    /**
     * The offer while it runs, or null once its last day is over in the team's timezone.
     *
     * @return array{monthlyOff: int, yearlyOff: int, endsOn: string, daysLeft: int}|null
     */
    public function offer(): ?array
    {
        $offer = config('estatecamp.pricing.offer');

        if ($offer === null) {
            return null;
        }

        $timezone = config('estatecamp.timezone');
        $today = CarbonImmutable::now($timezone)->startOfDay();
        $lastDay = CarbonImmutable::parse($offer['last_day'], $timezone)->startOfDay();

        if ($today->greaterThan($lastDay)) {
            return null;
        }

        return [
            'monthlyOff' => $offer['monthly_off'],
            'yearlyOff' => $offer['yearly_off'],
            'endsOn' => $lastDay->toDateString(),
            'daysLeft' => (int) $today->diffInDays($lastDay),
        ];
    }

    /**
     * Every plan with its prices, in whole dirhams, rounded down.
     *
     * @return list<array<string, mixed>>
     */
    public function plans(): array
    {
        $offer = $this->offer();
        $yearlyMonths = config('estatecamp.pricing.yearly_months');

        return array_map(function (array $plan) use ($offer, $yearlyMonths): array {
            $monthly = $plan['monthly'];
            $yearly = $monthly * 12;
            $yearlyNow = $offer ? intdiv($yearly * (100 - $offer['yearlyOff']), 100) : $monthly * $yearlyMonths;

            return [
                ...$plan,
                'monthly' => [
                    'full' => $monthly,
                    'now' => $offer ? intdiv($monthly * (100 - $offer['monthlyOff']), 100) : $monthly,
                ],
                'yearly' => [
                    'full' => $yearly,
                    'now' => $yearlyNow,
                    // Rounded up, so twelve of them are never less than the year costs.
                    'perMonth' => (int) ceil($yearlyNow / 12),
                ],
            ];
        }, config('estatecamp.pricing.plans'));
    }
}
