<?php

namespace App\Http\Middleware;

use App\Enums\DemoRequestStatus;
use App\Http\Controllers\HomeController;
use App\Models\DemoRequest;
use Illuminate\Http\Request;
use Inertia\Middleware;
use Tighten\Ziggy\Ziggy;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $appUrl = config('estatecamp.app_url');

        return [
            ...parent::share($request),
            // The app's own pages, which the website's buttons and links lead to.
            'appLinks' => [
                'login' => $appUrl.'/login',
                'getStarted' => $appUrl.'/get-started',
                'terms' => $appUrl.'/terms',
            ],
            // The video "How to use" in the site's menu plays, or null for none.
            'walkthrough' => fn (): ?array => $request->routeIs('admin.*') ? null : HomeController::walkthrough(),
            // The addresses people can write to, shown in the site's footer.
            'contactEmails' => [
                'contact' => config('estatecamp.contact.email'),
                'support' => config('estatecamp.contact.support'),
            ],
            // The admin signed in, how many demo requests wait for them, and whether
            // they still use a weak password, for the admin panel's frame.
            'auth' => fn (): array => [
                'user' => $request->user()?->only(['id', 'name', 'email']),
            ],
            'admin' => fn (): ?array => $request->user() && $request->routeIs('admin.*') ? [
                'newRequests' => DemoRequest::query()->where('status', DemoRequestStatus::New)->count(),
                'weakPassword' => (bool) $request->session()->get('admin.weak_password', false),
            ] : null,
            // Named routes for route() while pages are drawn on the server (see resources/js/ssr.jsx).
            'ziggy' => fn (): array => [
                ...(new Ziggy)->toArray(),
                'location' => $request->url(),
            ],
        ];
    }
}
