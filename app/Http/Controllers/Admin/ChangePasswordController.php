<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ChangePasswordRequest;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;

/**
 * The signed-in admin chooses a new password, which also ends the reminder
 * shown while they used a weak one.
 */
class ChangePasswordController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(ChangePasswordRequest $request): RedirectResponse
    {
        $request->user()->update(['password' => $request->validated('password')]);
        $request->session()->forget('admin.weak_password');

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Your password was changed.']);

        return back();
    }
}
