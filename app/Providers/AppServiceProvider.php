<?php

namespace App\Providers;

use App\Ssr\RenderOnceGateway;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;
use Inertia\Ssr\Gateway;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // What a new admin panel password must be: Password::defaults() wherever one is chosen.
        Password::defaults(fn (): Password => Password::min(10));

        // Where no SSR server can be kept running, Node draws each page once and it is kept (config/inertia.php).
        if (config('inertia.ssr.driver') === 'process') {
            $this->app->bind(Gateway::class, RenderOnceGateway::class);
        }
    }
}
