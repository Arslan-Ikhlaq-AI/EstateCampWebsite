<?php

use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    $this->withoutVite();
});

test('the home page sends people to the EstateCamp app to log in and get started', function () {
    config(['estatecamp.app_url' => 'https://app.estatecamp.test']);

    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Home')
            ->where('appLinks', [
                'login' => 'https://app.estatecamp.test/login',
                'getStarted' => 'https://app.estatecamp.test/get-started',
                'terms' => 'https://app.estatecamp.test/terms',
            ]));
});

test('the home page links to https addresses when the proxy in front of it handles HTTPS', function () {
    $this->withHeaders(['X-Forwarded-Proto' => 'https'])
        ->get('/')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where('ziggy.location', fn (string $location) => str_starts_with($location, 'https://')));
});

test('the home page tells search engines, AI assistants and link previews what it is', function () {
    $this->get('https://estatecamp.test/')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where('meta.title', 'AI-powered camp & property management')
            ->where('meta.description', config('estatecamp.seo.description')))
        ->assertSee('<title inertia>AI-powered camp &amp; property management · EstateCamp</title>', false)
        ->assertSee('<meta name="description" content="EstateCamp is the AI-powered system for worker camps and properties', false)
        ->assertSee('<meta name="robots" content="index, follow', false)
        ->assertSee('<link rel="canonical" href="https://estatecamp.test/">', false)
        ->assertSee('<meta property="og:title" content="AI-powered camp &amp; property management · EstateCamp">', false)
        ->assertSee('<meta property="og:image" content="https://estatecamp.test/images/brand/estatecamp-social.jpg">', false)
        ->assertSee('<meta name="twitter:card" content="summary_large_image">', false)
        ->assertSee('"@type":"SoftwareApplication"', false);

    expect(public_path('images/brand/estatecamp-social.jpg'))->toBeFile();
});

test('the admin panel stays out of search results', function () {
    $this->get(route('admin.login'))
        ->assertOk()
        ->assertSee('<meta name="robots" content="noindex, nofollow">', false)
        ->assertDontSee('og:title', false)
        ->assertDontSee('application/ld+json', false);
});

test('search engines and AI assistants are welcomed, and shown the sitemap and the summary written for them', function () {
    $robots = file_get_contents(public_path('robots.txt'));

    expect($robots)
        ->toContain("User-agent: *\nAllow: /")
        ->toContain('User-agent: GPTBot')
        ->toContain('User-agent: ClaudeBot')
        ->toContain('User-agent: PerplexityBot')
        ->toContain('Sitemap: https://estatecamp.com/sitemap.xml')
        ->and(file_get_contents(public_path('sitemap.xml')))->toContain('<loc>https://estatecamp.com/</loc>')
        ->and(file_get_contents(public_path('llms.txt')))->toStartWith('# EstateCamp');
});

test('the home page address with stray text stuck to it still leads to the home page', function (string $address) {
    $this->get($address)
        ->assertStatus(301)
        ->assertRedirect('/');
})->with(['/,open', '/)', '/%22', '/%20and%20more', '/,/deeper']);

test('addresses that were never pages still say so', function (string $address) {
    $this->get($address)->assertNotFound();
})->with(['/pricing', '/.env', '/wp-login.php', '/_debug']);
