<?php

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    $this->withoutVite();
});

test('guests can neither see nor change an account', function (string $method, string $routeName) {
    $this->{$method}(route($routeName))->assertRedirect(route('admin.login'));
})->with([
    ['get', 'admin.account.edit'],
    ['put', 'admin.account.update'],
    ['put', 'admin.account.password'],
]);

test('the account page is shown to the signed-in admin', function () {
    $this->actingAs(User::factory()->create())
        ->get(route('admin.account.edit'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('Admin/Account'));
});

test('an admin changes their name and the email they sign in with', function () {
    $admin = User::factory()->create(['name' => 'Asnath', 'email' => 'asnath@estatecamp.test']);

    $this->actingAs($admin)
        ->from(route('admin.account.edit'))
        ->put(route('admin.account.update'), ['name' => 'Asnath Mwangi', 'email' => 'asnath.m@estatecamp.test'])
        ->assertRedirect(route('admin.account.edit'))
        ->assertInertiaFlash('toast.message', 'Your details were saved.');

    expect($admin->fresh())
        ->name->toBe('Asnath Mwangi')
        ->email->toBe('asnath.m@estatecamp.test');
});

test('an admin cannot take an email another admin signs in with', function () {
    User::factory()->create(['email' => 'arslan@estatecamp.test']);
    $admin = User::factory()->create(['email' => 'asnath@estatecamp.test']);

    $this->actingAs($admin)
        ->from(route('admin.account.edit'))
        ->put(route('admin.account.update'), ['name' => 'Asnath', 'email' => 'arslan@estatecamp.test'])
        ->assertSessionHasErrors(['email' => 'Another admin already signs in with that email.']);

    expect($admin->fresh()->email)->toBe('asnath@estatecamp.test');
});

test('an admin changes the starter password, and the reminder goes away', function () {
    $admin = User::factory()->create(['email' => 'asnath@estatecamp.test']);

    $this->post(route('admin.login.store'), ['email' => 'asnath@estatecamp.test', 'password' => 'password']);

    $this->get(route('admin.dashboard'))
        ->assertInertia(fn (Assert $page) => $page->where('admin.weakPassword', true));

    $this->from(route('admin.account.edit'))
        ->put(route('admin.account.password'), [
            'current_password' => 'password',
            'password' => 'camps-and-cheques-2027',
            'password_confirmation' => 'camps-and-cheques-2027',
        ])
        ->assertRedirect(route('admin.account.edit'))
        ->assertSessionHasNoErrors()
        ->assertInertiaFlash('toast.message', 'Your password was changed.');

    expect(Hash::check('camps-and-cheques-2027', $admin->fresh()->password))->toBeTrue();

    $this->get(route('admin.dashboard'))
        ->assertInertia(fn (Assert $page) => $page->where('admin.weakPassword', false));
});

test('signing in with a strong password brings no reminder', function () {
    User::factory()->create(['email' => 'arslan@estatecamp.test', 'password' => 'camps-and-cheques-2027']);

    $this->post(route('admin.login.store'), ['email' => 'arslan@estatecamp.test', 'password' => 'camps-and-cheques-2027']);

    $this->get(route('admin.dashboard'))
        ->assertInertia(fn (Assert $page) => $page->where('admin.weakPassword', false));
});

test('a new password needs the current one, ten characters and the same typing twice', function (array $form, array $errors) {
    $admin = User::factory()->create();

    $this->actingAs($admin)
        ->from(route('admin.account.edit'))
        ->put(route('admin.account.password'), [
            'current_password' => 'password',
            'password' => 'camps-and-cheques-2027',
            'password_confirmation' => 'camps-and-cheques-2027',
            ...$form,
        ])
        ->assertSessionHasErrors($errors);

    expect(Hash::check('password', $admin->fresh()->password))->toBeTrue();
})->with([
    'wrong current password' => [['current_password' => 'not-my-password'], ['current_password' => 'That isn’t your current password.']],
    'too short' => [['password' => 'short', 'password_confirmation' => 'short'], ['password' => 'Use at least 10 characters.']],
    'typed differently' => [['password_confirmation' => 'camps-and-cheques-2028'], ['password' => 'The two new passwords don’t match.']],
]);
