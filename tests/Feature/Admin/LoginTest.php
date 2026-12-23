<?php

use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    $this->withoutVite();
});

test('guests who open the admin panel are sent to sign in', function () {
    $this->get('/admin')->assertRedirect(route('admin.login'));
});

test('the sign-in page is shown to guests', function () {
    $this->get(route('admin.login'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('Admin/Login'));
});

test('an admin signs in and goes to the overview', function () {
    $admin = User::factory()->create(['email' => 'team@estatecamp.test']);

    $this->post(route('admin.login.store'), ['email' => 'team@estatecamp.test', 'password' => 'password'])
        ->assertRedirect(route('admin.dashboard'));

    $this->assertAuthenticatedAs($admin);
});

test('after signing in the admin goes to the page they first asked for', function () {
    User::factory()->create(['email' => 'team@estatecamp.test']);

    $this->get(route('admin.demo-requests.index'))->assertRedirect(route('admin.login'));

    $this->post(route('admin.login.store'), ['email' => 'team@estatecamp.test', 'password' => 'password'])
        ->assertRedirect(route('admin.demo-requests.index'));
});

test('a wrong password is turned away', function () {
    User::factory()->create(['email' => 'team@estatecamp.test']);

    $this->from(route('admin.login'))
        ->post(route('admin.login.store'), ['email' => 'team@estatecamp.test', 'password' => 'wrong-password'])
        ->assertRedirect(route('admin.login'))
        ->assertSessionHasErrors(['email' => 'That email and password don’t match an admin account.']);

    $this->assertGuest();
});

test('signing in locks for a while after five wrong passwords', function () {
    User::factory()->create(['email' => 'team@estatecamp.test']);

    foreach (range(1, 5) as $attempt) {
        $this->post(route('admin.login.store'), ['email' => 'team@estatecamp.test', 'password' => 'wrong-password']);
    }

    $this->post(route('admin.login.store'), ['email' => 'team@estatecamp.test', 'password' => 'password'])
        ->assertSessionHasErrors('email');

    expect(session('errors')->first('email'))->toStartWith('Too many attempts.');
    $this->assertGuest();
});

test('a signed-in admin who opens the sign-in page goes to the overview', function () {
    $this->actingAs(User::factory()->create())
        ->get(route('admin.login'))
        ->assertRedirect(route('admin.dashboard'));
});

test('an admin signs out', function () {
    $this->actingAs(User::factory()->create())
        ->post(route('admin.logout'))
        ->assertRedirect(route('admin.login'));

    $this->assertGuest();
});
