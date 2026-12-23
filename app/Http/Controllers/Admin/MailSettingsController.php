<?php

namespace App\Http\Controllers\Admin;

use App\Enums\SmtpEncryption;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateMailSettingsRequest;
use App\Models\DemoRequest;
use App\Models\MailSetting;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

/**
 * The SMTP account the website sends from, and who the demo request
 * alerts go to (DEMO_REQUEST_NOTIFY_EMAILS, shown here to check).
 */
class MailSettingsController extends Controller
{
    /**
     * Show the mail settings. The saved password never leaves the server.
     */
    public function edit(): Response
    {
        $settings = MailSetting::current();
        $configured = (array) config('estatecamp.demo_requests.notify', []);
        $recipients = DemoRequest::notificationRecipients();

        return Inertia::render('Admin/Settings/Mail', [
            'settings' => [
                ...$settings->only(['enabled', 'host', 'port', 'username', 'from_address', 'from_name', 'send_confirmation']),
                'encryption' => $settings->encryption->value,
                'has_password' => filled($settings->password),
            ],
            'isActive' => $settings->isActive(),
            'recipients' => $recipients,
            'invalidRecipients' => array_values(array_filter($configured, fn (string $address) => ! in_array(strtolower($address), $recipients, true))),
            'encryptionOptions' => SmtpEncryption::options(),
            'fallback' => [
                'mailer' => config('mail.default'),
                'host' => config('mail.default') === 'smtp' ? config('mail.mailers.smtp.host') : null,
                'from' => config('mail.from.address'),
            ],
        ]);
    }

    /**
     * Save the mail settings. A blank password keeps the one saved before.
     */
    public function update(UpdateMailSettingsRequest $request): RedirectResponse
    {
        $settings = MailSetting::current();
        $settings->fill($request->safe()->except('password'));

        if ($request->filled('password')) {
            $settings->password = $request->validated('password');
        }

        $settings->save();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Mail settings saved.']);

        return back();
    }
}
