<?php

use App\Models\User;
use Illuminate\Support\Facades\Hash;

test('an admin is added from the command line and can sign in', function () {
    $this->artisan('admin:create', ['--name' => 'Sara Al Hashimi', '--email' => 'sara@estatecamp.test', '--password' => 'a-strong-password'])
        ->assertSuccessful();

    $admin = User::sole();

    expect($admin->name)->toBe('Sara Al Hashimi')
        ->and(Hash::check('a-strong-password', $admin->password))->toBeTrue();

    $this->post(route('admin.login.store'), ['email' => 'sara@estatecamp.test', 'password' => 'a-strong-password'])
        ->assertRedirect(route('admin.dashboard'));
});

test('running it for an existing admin sets a new password', function () {
    $admin = User::factory()->create(['email' => 'sara@estatecamp.test', 'name' => 'Sara']);

    $this->artisan('admin:create', ['--email' => 'sara@estatecamp.test', '--password' => 'another-strong-password'])
        ->assertSuccessful();

    expect(User::count())->toBe(1)
        ->and($admin->fresh()->name)->toBe('Sara')
        ->and(Hash::check('another-strong-password', $admin->fresh()->password))->toBeTrue();
});

test('a short password is refused', function () {
    $this->artisan('admin:create', ['--name' => 'Sara', '--email' => 'sara@estatecamp.test', '--password' => 'short'])
        ->assertFailed();

    expect(User::count())->toBe(0);
});
