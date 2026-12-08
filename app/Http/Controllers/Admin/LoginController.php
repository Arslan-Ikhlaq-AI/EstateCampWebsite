<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\LoginRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Signing in to the admin panel and out of it. There is no sign-up: admins
 * are added on the server with `php artisan db:seed` (the team's accounts)
 * or `php artisan admin:create`.
 */
class LoginController extends Controller
{
    /**
     * Show the sign-in page.
     */
    public function create(): Response
    {
        return Inertia::render('Admin/Login');
    }

    /**
     * Sign in, and go where the admin was headed. Signing in with a weak
     * password, such as the starter one, keeps a reminder to change it on
     * every page until they do.
     */
    public function store(LoginRequest $request): RedirectResponse
    {
        $request->authenticate();
        $request->session()->regenerate();
        $request->session()->put('admin.weak_password', $request->hasWeakPassword());

        return redirect()->intended(route('admin.dashboard'));
    }

    /**
     * Sign out.
     */
    public function destroy(Request $request): RedirectResponse
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('admin.login');
    }
}
