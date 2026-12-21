<?php

use App\Http\Controllers\Admin\AccountController;
use App\Http\Controllers\Admin\ChangePasswordController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\DemoRequestController as AdminDemoRequestController;
use App\Http\Controllers\Admin\DemoRequestExportController;
use App\Http\Controllers\Admin\DemoRequestNoteController;
use App\Http\Controllers\Admin\LoginController;
use App\Http\Controllers\Admin\MailSettingsController;
use App\Http\Controllers\Admin\SendTestEmailController;
use App\Http\Controllers\DemoRequestController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\PricingController;
use Illuminate\Support\Facades\Route;

Route::get('/', HomeController::class)->name('home');
Route::get('/pricing', PricingController::class)->name('pricing');

/*
| The home page's address copied out of a sentence often arrives with the
| next character stuck to it ("estatecamp.com/,open", "estatecamp.com/)").
| People and AI assistants who ask for those mean the home page.
*/
Route::redirect('/{strayText}', '/', 301)->where('strayText', '[^A-Za-z0-9._~\-].*');

Route::post('/demo-requests', [DemoRequestController::class, 'store'])
    ->middleware('throttle:5,1')
    ->name('demo-requests.store');

/*
| The admin panel: the team signs in to follow up demo requests and set up
| the emails. Admins are added with `php artisan db:seed` (the team's
| accounts, see AdminUserSeeder) or `php artisan admin:create`.
*/
Route::prefix('admin')->name('admin.')->group(function () {
    Route::middleware('guest')->group(function () {
        Route::get('/login', [LoginController::class, 'create'])->name('login');
        Route::post('/login', [LoginController::class, 'store'])->name('login.store');
    });

    Route::middleware('auth')->group(function () {
        Route::post('/logout', [LoginController::class, 'destroy'])->name('logout');

        Route::get('/', DashboardController::class)->name('dashboard');

        Route::get('/demo-requests', [AdminDemoRequestController::class, 'index'])->name('demo-requests.index');
        Route::get('/demo-requests/export', DemoRequestExportController::class)->name('demo-requests.export');
        Route::get('/demo-requests/{demoRequest}', [AdminDemoRequestController::class, 'show'])->whereNumber('demoRequest')->name('demo-requests.show');
        Route::patch('/demo-requests/{demoRequest}', [AdminDemoRequestController::class, 'update'])->whereNumber('demoRequest')->name('demo-requests.update');
        Route::delete('/demo-requests/{demoRequest}', [AdminDemoRequestController::class, 'destroy'])->whereNumber('demoRequest')->name('demo-requests.destroy');
        Route::post('/demo-requests/{demoRequest}/notes', [DemoRequestNoteController::class, 'store'])->whereNumber('demoRequest')->name('demo-requests.notes.store');

        Route::get('/settings/mail', [MailSettingsController::class, 'edit'])->name('settings.mail.edit');
        Route::put('/settings/mail', [MailSettingsController::class, 'update'])->name('settings.mail.update');
        Route::post('/settings/mail/test', SendTestEmailController::class)->middleware('throttle:6,1')->name('settings.mail.test');

        Route::get('/account', [AccountController::class, 'edit'])->name('account.edit');
        Route::put('/account', [AccountController::class, 'update'])->name('account.update');
        Route::put('/account/password', ChangePasswordController::class)->middleware('throttle:6,1')->name('account.password');
    });
});
