<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        {{-- Each page's <Head> gives the title and description; with SSR they arrive here as HTML. --}}
        @inertiaHead

        @isset($seo)
            {{-- A public page: named and described here too when it was not drawn on the server, so search engines, AI assistants and link previews always read them. --}}
            @if (empty($__inertiaSsrResponse))
                <title inertia>{{ $seo['title'] }} · {{ config('app.name') }}</title>
                <meta name="description" content="{{ $seo['description'] }}" inertia="description">
            @endif

            <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
            <link rel="canonical" href="{{ $seo['url'] }}">

            <meta property="og:type" content="website">
            <meta property="og:site_name" content="{{ config('app.name') }}">
            <meta property="og:title" content="{{ $seo['title'] }} · {{ config('app.name') }}">
            <meta property="og:description" content="{{ $seo['description'] }}">
            <meta property="og:url" content="{{ $seo['url'] }}">
            <meta property="og:image" content="{{ $seo['image'] }}">
            <meta property="og:image:width" content="1200">
            <meta property="og:image:height" content="630">
            <meta property="og:image:alt" content="{{ config('app.name') }}: {{ $seo['title'] }}">
            <meta property="og:locale" content="en_US">

            <meta name="twitter:card" content="summary_large_image">
            <meta name="twitter:title" content="{{ $seo['title'] }} · {{ config('app.name') }}">
            <meta name="twitter:description" content="{{ $seo['description'] }}">
            <meta name="twitter:image" content="{{ $seo['image'] }}">

            <script type="application/ld+json">{!! json_encode($seo['structuredData'], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP) !!}</script>
        @else
            {{-- The admin panel is the team's own and stays out of search results. --}}
            <meta name="robots" content="noindex, nofollow">
        @endisset

        <link rel="icon" href="/favicon.png?v=2" type="image/png">
        <link rel="apple-touch-icon" href="/images/brand/apple-touch-icon.png?v=2">

        @fonts

        @routes
        @viteReactRefresh
        @vite(['resources/js/app.jsx', "resources/js/Pages/{$page['component']}.jsx"])
    </head>
    <body class="font-sans antialiased">
        @inertia
    </body>
</html>
