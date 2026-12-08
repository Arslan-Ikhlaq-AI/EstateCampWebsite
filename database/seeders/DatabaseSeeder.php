<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database: the team's admin accounts everywhere,
     * and sample demo requests to look at everywhere but the live site.
     *
     * On the server: php artisan db:seed --force
     */
    public function run(): void
    {
        $this->call(AdminUserSeeder::class);

        if (! app()->isProduction()) {
            $this->call(DemoRequestSeeder::class);
        }
    }
}
