<?php

namespace App\Pricing;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Throwable;

/**
 * What one dirham is worth in the pricing page's other currencies, asked for
 * every few hours. When new rates cannot be had, the last ones are kept, or
 * those in config/estatecamp.php when there never were any.
 */
class ExchangeRates
{
    private const CACHE_KEY = 'pricing.exchange-rates';

    private const RETRY_KEY = 'pricing.exchange-rates.retry';

    /**
     * How long rates are shown before newer ones are asked for: the source has a new set each day.
     */
    private const FRESH_HOURS = 6;

    private const TIMEOUT_SECONDS = 3;

    private const RETRY_AFTER_MINUTES = 15;

    /**
     * How far a rate may be from the one in the config before it is taken for a mistake.
     */
    private const MOST_CHANGE = 0.5;

    /**
     * The rates to show now, and the day they are from.
     *
     * @return array{date: string, rates: array<string, float>}
     */
    public function latest(): array
    {
        $kept = Cache::get(self::CACHE_KEY);

        if (is_array($kept) && $kept['fetched_at'] > now()->subHours(self::FRESH_HOURS)->getTimestamp()) {
            return $kept['quote'];
        }

        // One visitor asks; after a failure nobody waits for it again for a while.
        if (Cache::add(self::RETRY_KEY, true, now()->addMinutes(self::RETRY_AFTER_MINUTES))) {
            $quote = $this->fetch();

            if ($quote !== null) {
                Cache::forever(self::CACHE_KEY, ['fetched_at' => now()->getTimestamp(), 'quote' => $quote]);
                Cache::forget(self::RETRY_KEY);

                return $quote;
            }
        }

        return $kept['quote'] ?? config('estatecamp.pricing.fallback_rates');
    }

    /**
     * The latest rates from the first address that answers with sound ones.
     *
     * @return array{date: string, rates: array<string, float>}|null
     */
    private function fetch(): ?array
    {
        foreach (config('estatecamp.pricing.rate_sources') as $address) {
            try {
                $answer = Http::timeout(self::TIMEOUT_SECONDS)->get($address)->throw()->json();
                $rates = $this->soundRates($answer['aed'] ?? []);

                if ($rates !== null && preg_match('/^\d{4}-\d{2}-\d{2}$/', (string) ($answer['date'] ?? ''))) {
                    return ['date' => $answer['date'], 'rates' => $rates];
                }
            } catch (Throwable $exception) {
                Log::warning('The exchange rates could not be fetched: '.$exception->getMessage());
            }
        }

        return null;
    }

    /**
     * The rates the page needs, or null when one is missing or cannot be right.
     *
     * @param  array<string, mixed>  $answer
     * @return array<string, float>|null
     */
    private function soundRates(array $answer): ?array
    {
        $rates = [];

        foreach (config('estatecamp.pricing.fallback_rates.rates') as $currency => $usual) {
            $rate = $answer[strtolower($currency)] ?? null;

            if (! is_numeric($rate) || abs($rate / $usual - 1) > self::MOST_CHANGE) {
                return null;
            }

            $rates[$currency] = (float) $rate;
        }

        return $rates;
    }
}
