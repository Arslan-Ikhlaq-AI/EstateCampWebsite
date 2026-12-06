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
