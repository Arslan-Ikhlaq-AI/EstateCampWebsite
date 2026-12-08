<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

/**
 * The team's admin panel accounts, each with the starter password
 * "password". The panel asks them to choose their own after signing in.
 *
 * Safe to run on the live server, and again later: an account that already
 * exists is left as it is, so a password someone changed is never reset.
 */
class AdminUserSeeder extends Seeder
{
    /**
     * The password every account starts with.
     */
    public const STARTER_PASSWORD = 'password';

    /**
     * Who gets an account: the name shown in the panel, and the email they sign in with.
     *
     * @var list<array{name: string, email: string}>
     */
    public const ADMINS = [
        ['name' => 'Arslan Ikhlaq', 'email' => 'arslan@estatecamp.com'],
        ['name' => 'Hasnat', 'email' => 'hasnat@estatecamp.com'],
    ];

    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        foreach (self::ADMINS as $admin) {
            $user = User::query()->firstOrCreate(
                ['email' => $admin['email']],
                ['name' => $admin['name'], 'password' => self::STARTER_PASSWORD],
            );

            $this->command?->outputComponents()->twoColumnDetail(
                "{$admin['name']} <fg=gray>{$admin['email']}</>",
                $user->wasRecentlyCreated ? '<fg=green;options=bold>CREATED</>' : '<fg=yellow;options=bold>ALREADY THERE</>',
            );
        }
    }
}
