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
