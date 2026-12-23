<?php

return [

    /*
    |--------------------------------------------------------------------------
    | EstateCamp app
    |--------------------------------------------------------------------------
    |
    | Where the EstateCamp app itself runs. The website's "Log in" and
    | "Get started" buttons and its Terms link send people to these pages of
    | the app. (The admin panel at /admin is the website's own.)
    |
    */

    'app_url' => rtrim((string) env('ESTATECAMP_APP_URL', 'http://localhost:8000'), '/'),

    /*
    |--------------------------------------------------------------------------
    | Contact
    |--------------------------------------------------------------------------
    |
    | The addresses the website shows for getting in touch: one for general
    | and sales questions, one for help with the app.
    |
    */

    'contact' => [
        'email' => env('ESTATECAMP_CONTACT_EMAIL', 'contact@estatecamp.com'),
        'support' => env('ESTATECAMP_SUPPORT_EMAIL', 'support@estatecamp.com'),
    ],

    /*
    |--------------------------------------------------------------------------
    | Search engines and link previews
    |--------------------------------------------------------------------------
    |
    | How the home page is named and described in search results, AI
    | assistants and the cards shown when its link is shared, and the picture
    | on those cards (1200 by 630, under public/).
    |
    */

    'seo' => [
        'title' => 'AI-powered camp & property management',
        'description' => 'EstateCamp is the AI-powered system for worker camps and properties: rooms, contracts, cheques, quotations, payments and team chat, with ECScout AI, the assistant that answers questions and does the paperwork.',
        'image' => '/images/brand/estatecamp-social.jpg',
        'logo' => '/images/brand/estatecamp-mark.png',
    ],

    /*
    |--------------------------------------------------------------------------
    | How to use video
    |--------------------------------------------------------------------------
    |
    | The product guide that "How to use" in the site's menu plays over the
    | page. The address can be a YouTube, Vimeo or Google Drive link, played
    | in that site's own player, or a video file (an .mp4). Leave it empty
    | and the menu offers "Book a demo" in its place.
    |
    | The rest describes the video at that address: its poster (under
    | public/), its length in seconds and the day it was published. Change
    | them with the video.
    |
    */

    'walkthrough' => [
        'url' => env('ESTATECAMP_WALKTHROUGH_VIDEO_URL'),
        'poster' => '/videos/how-estatecamp-works-poster.webp',
        'seconds' => 478,
        'published' => '2026-12-23',
    ],

    /*
    |--------------------------------------------------------------------------
    | Pricing
    |--------------------------------------------------------------------------
    |
    | The plans on the pricing page, in dirhams a month without VAT. Change a
    | price, a limit or the offer here and the whole page follows; the
    | summary for AI assistants, public/llms.txt, is changed by hand.
    |
    | - rooms: the most rooms, shops and apartments of the plan, null for no limit.
    | - includes: what the plan has beyond the modules every plan has, from
    |   team_chat, quotations, payroll, team_setup and priority_support.
    |
    | The offer takes `monthly_off` and `yearly_off` percent off and ends by
    | itself after `last_day`, in the timezone below; set it to null for none.
    | Without an offer, a year paid at once costs `yearly_months` months.
    |
    | The other currencies follow the day's exchange rate, asked for every
    | few hours from `rate_sources` (see App\Pricing\ExchangeRates).
    |
    */

    'pricing' => [
        'seo' => [
            'title' => 'Pricing for camps & properties',
            'description' => 'EstateCamp pricing: four plans by the number of rooms you run, from up to 1,000 rooms to no limit, with unlimited camps and properties. Prices in AED, USD, SAR, PKR and EUR.',
        ],

        'yearly_months' => 10,

        // Every plan starts with this many months free; the first payment is due after them.
        'free_months' => 1,

        'offer' => [
            'monthly_off' => 30,
            'yearly_off' => 50,
            'last_day' => '2027-01-10',
        ],

        'rate_sources' => [
            'https://latest.currency-api.pages.dev/v1/currencies/aed.min.json',
            'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/aed.min.json',
        ],

        // One dirham in each currency, for when no rates could ever be fetched.
        'fallback_rates' => [
            'date' => '2026-12-21',
            'rates' => ['USD' => 0.27229, 'SAR' => 1.02421, 'PKR' => 75.51, 'EUR' => 0.25489],
        ],

        'plans' => [
            [
                'key' => 'basic',
                'name' => 'Basic',
                'monthly' => 999,
                'rooms' => 1000,
                'includes' => [],
            ],
            [
                'key' => 'professional',
                'name' => 'Professional',
                'monthly' => 1999,
                'rooms' => 3000,
                'includes' => ['team_chat', 'quotations', 'payroll'],
            ],
            [
                'key' => 'business',
                'name' => 'Business',
                'monthly' => 4900,
                'rooms' => 5000,
                'includes' => ['team_chat', 'quotations', 'payroll'],
            ],
            [
                'key' => 'enterprise',
                'name' => 'Enterprise',
                'monthly' => 10000,
                'rooms' => null,
                'includes' => ['team_chat', 'quotations', 'payroll', 'team_setup', 'priority_support'],
            ],
        ],
    ],

    /*
    |--------------------------------------------------------------------------
    | Demo requests
    |--------------------------------------------------------------------------
    |
    | Each "Book a demo" request is saved for the admin panel and emailed to
    | the team: list their addresses in DEMO_REQUEST_NOTIFY_EMAILS, separated
    | by commas. The emails go out through the SMTP account saved on the
    | admin panel's mail settings page, or the MAIL_* settings until then.
    |
    */

    'demo_requests' => [
        'notify' => array_values(array_filter(array_map(
            'trim',
            explode(',', (string) env('DEMO_REQUEST_NOTIFY_EMAILS', '')),
        ))),
    ],

    /*
    |--------------------------------------------------------------------------
    | Timezone
    |--------------------------------------------------------------------------
    |
    | Times are stored in UTC; the admin panel and the emails show them in
    | the team's own timezone.
    |
    */

    'timezone' => $timezone = env('ESTATECAMP_TIMEZONE', 'Asia/Dubai'),

    // How the timezone is named beside a time: "Asia/Dubai" reads "Dubai time".
    'timezone_label' => str_replace('_', ' ', basename((string) $timezone)).' time',

];
