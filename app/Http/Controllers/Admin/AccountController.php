<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateAccountRequest;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

/**
 * The signed-in admin's own account: their name, the email they sign in
 * with, and their password (see ChangePasswordController).
 */
class AccountController extends Controller
{
    /**
     * Show the account page.
     */
    public function edit(): Response
    {
        return Inertia::render('Admin/Account');
    }

    /**
     * Save the admin's name and email.
     */
    public function update(UpdateAccountRequest $request): RedirectResponse
    {
        $request->user()->update($request->validated());

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Your details were saved.']);

        return back();
    }
}
