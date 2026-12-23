<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SendTestEmailRequest;
use App\Mail\TestEmail;
use App\Models\MailSetting;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Throwable;

/**
 * Sends a test email with the saved mail settings, and says plainly what
 * went wrong when the mail server refuses it.
 */
class SendTestEmailController extends Controller
{
    /**
     * Mailers that keep emails on the server instead of delivering them.
     *
     * @var list<string>
     */
    private const UNDELIVERED_MAILERS = ['log', 'array'];

    /**
     * Send the test email.
     */
    public function __invoke(SendTestEmailRequest $request): RedirectResponse
    {
        $settings = MailSetting::current();
        $email = $request->validated('email');
        $sentThrough = $settings->isActive()
            ? "{$settings->host}:{$settings->port} ({$settings->encryption->label()})"
            : 'the .env mailer ('.config('mail.default').')';

        try {
            $settings->mailer()->to($email)->send(new TestEmail($sentThrough));
        } catch (Throwable $exception) {
            Inertia::flash('toast', ['type' => 'error', 'message' => 'The mail server refused the test: '.$exception->getMessage()]);

            return back();
        }

        if (! $settings->isActive() && in_array(config('mail.default'), self::UNDELIVERED_MAILERS, true)) {
            Inertia::flash('toast', ['type' => 'warning', 'message' => 'The test was written to the log, not delivered: switch on and save the SMTP settings first.']);

            return back();
        }

        Inertia::flash('toast', ['type' => 'success', 'message' => "Test email sent to {$email} through {$sentThrough}."]);

        return back();
    }
}
