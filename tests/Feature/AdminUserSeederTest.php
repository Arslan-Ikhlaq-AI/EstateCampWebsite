<?php

use App\Models\DemoRequest;
use App\Models\User;
use Database\Seeders\AdminUserSeeder;
use Illuminate\Support\Facades\Hash;

test('the team’s admins sign in with the starter password once seeded', function (string $name, string $email) {
    $this->seed(AdminUserSeeder::class);

    expect(User::query()->where('email', $email)->sole())->name->toBe($name);

    $this->post(route('admin.login.store'), ['email' => $email, 'password' => 'password'])
        ->assertRedirect(route('admin.dashboard'));

    $this->assertAuthenticated();
})->with([
    'Arslan' => ['Arslan Ikhlaq', 'arslan@estatecamp.com'],
    'Hasnat' => ['Hasnat', 'hasnat@estatecamp.com'],
]);

test('seeding again leaves the accounts as they are, with any password an admin chose', function () {
    $this->seed(AdminUserSeeder::class);

    User::query()->where('email', 'arslan@estatecamp.com')->sole()->update(['password' => 'a-password-of-my-own']);

    $this->seed(AdminUserSeeder::class);

    expect(User::count())->toBe(2)
        ->and(Hash::check('a-password-of-my-own', User::query()->where('email', 'arslan@estatecamp.com')->sole()->password))->toBeTrue();
});

test('on the live site seeding adds the admins and no sample demo requests', function () {
    $this->app->detectEnvironment(fn (): string => 'production');

    $this->artisan('db:seed', ['--force' => true])->assertSuccessful();

    expect(User::query()->orderBy('email')->pluck('email')->all())->toBe(['arslan@estatecamp.com', 'hasnat@estatecamp.com'])
        ->and(DemoRequest::count())->toBe(0);
});

test('while developing seeding also adds sample demo requests to look at', function () {
    $this->artisan('db:seed')->assertSuccessful();

    expect(User::count())->toBe(2)
        ->and(DemoRequest::count())->toBeGreaterThan(0);
});
