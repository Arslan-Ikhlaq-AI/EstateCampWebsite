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
