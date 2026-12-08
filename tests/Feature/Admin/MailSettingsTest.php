<?php

use App\Enums\SmtpEncryption;
use App\Mail\TestEmail;
use App\Models\MailSetting;
use App\Models\User;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Inertia\Testing\AssertableInertia as Assert;
use Symfony\Component\Mailer\Exception\TransportException;

beforeEach(function () {
    $this->withoutVite();
    $this->admin = User::factory()->create();
});

/**
 * The mail settings form as an admin fills it in.
 *
 * @return array<string, mixed>
 */
function smtpForm(array $overrides = []): array
{
    return [
        'enabled' => true,
        'host' => 'smtp.gmail.com',
        'port' => 587,
        'encryption' => 'tls',
        'username' => 'hello@estatecamp.com',
        'password' => 'app-password-1234',
        'from_address' => 'hello@estatecamp.com',
        'from_name' => 'EstateCamp',
        'send_confirmation' => true,
        ...$overrides,
    ];
}

test('the mail settings page shows the saved account, never its password, and who gets alerts', function () {
    config(['estatecamp.demo_requests.notify' => ['sales@estatecamp.test', 'ops@estatecamp.test', 'not-an-email']]);
    MailSetting::factory()->create();

    $this->actingAs($this->admin)
        ->get(route('admin.settings.mail.edit'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Admin/Settings/Mail')
            ->where('settings.host', 'smtp.estatecamp.test')
            ->where('settings.encryption', 'tls')
            ->where('settings.has_password', true)
            ->missing('settings.password')
            ->where('isActive', true)
            ->where('recipients', ['sales@estatecamp.test', 'ops@estatecamp.test'])
            ->where('invalidRecipients', ['not-an-email']));
});

test('the SMTP account is saved, with its password encrypted', function () {
    $this->actingAs($this->admin)
        ->put(route('admin.settings.mail.update'), smtpForm())
        ->assertSessionHasNoErrors()
        ->assertInertiaFlash('toast.message', 'Mail settings saved.');

    $settings = MailSetting::sole();
    $storedPassword = DB::table('mail_settings')->value('password');

    expect($settings)
        ->isActive()->toBeTrue()
        ->host->toBe('smtp.gmail.com')
        ->port->toBe(587)
        ->encryption->toBe(SmtpEncryption::Tls)
        ->password->toBe('app-password-1234')
        ->and($storedPassword)->not->toContain('app-password-1234')
        ->and(Crypt::decryptString($storedPassword))->toBe('app-password-1234');
});

test('saving without a password keeps the one saved before', function () {
    MailSetting::factory()->create(['password' => 'kept-secret']);

    $this->actingAs($this->admin)
        ->put(route('admin.settings.mail.update'), smtpForm(['password' => '', 'host' => 'smtp.office365.com']))
        ->assertSessionHasNoErrors();

    expect(MailSetting::sole())
        ->host->toBe('smtp.office365.com')
        ->password->toBe('kept-secret');
});

test('a switched-on account needs a server, a port and an address to send from', function () {
    $this->actingAs($this->admin)
        ->put(route('admin.settings.mail.update'), smtpForm(['host' => '', 'port' => '', 'from_address' => 'not-an-email']))
        ->assertSessionHasErrors([
            'host' => 'Enter the SMTP server, such as smtp.gmail.com.',
            'port' => 'Enter the port, usually 587 or 465.',
            'from_address' => 'Enter a valid email address.',
        ]);

    $this->put(route('admin.settings.mail.update'), smtpForm(['enabled' => false, 'host' => '', 'port' => '', 'from_address' => '']))
        ->assertSessionHasNoErrors();

    expect(MailSetting::sole()->isActive())->toBeFalse();
});

test('a test email goes out through the saved SMTP account', function () {
    Mail::fake();
    MailSetting::factory()->create();

    $this->actingAs($this->admin)
        ->post(route('admin.settings.mail.test'), ['email' => 'me@estatecamp.test'])
        ->assertInertiaFlash('toast.type', 'success');

    Mail::assertSent(TestEmail::class, fn (TestEmail $mail) => $mail->hasTo('me@estatecamp.test')
        && $mail->mailer === MailSetting::MAILER
        && $mail->sentThrough === 'smtp.estatecamp.test:587 (STARTTLS (port 587))');
});

test('a test email warns when emails are only written to the log', function () {
    Mail::fake();
    config(['mail.default' => 'log']);

    $this->actingAs($this->admin)
        ->post(route('admin.settings.mail.test'), ['email' => 'me@estatecamp.test'])
        ->assertInertiaFlash('toast.type', 'warning');
});

test('a test email says what the mail server answered when it fails', function () {
    Mail::shouldReceive('mailer')->andThrow(new TransportException('Expected response code "235" but got code "535", with message "535 Authentication failed".'));

    $this->actingAs($this->admin)
        ->post(route('admin.settings.mail.test'), ['email' => 'me@estatecamp.test'])
        ->assertInertiaFlash('toast.type', 'error')
        ->assertInertiaFlash('toast.message', 'The mail server refused the test: Expected response code "235" but got code "535", with message "535 Authentication failed".');
});

test('the site greets the mail server as its own domain', function () {
    config(['app.url' => 'https://estatecamp.com']);

    expect(MailSetting::factory()->make()->mailerConfig()['local_domain'])->toBe('estatecamp.com');
});

test('each kind of security connects the way the provider expects', function (SmtpEncryption $encryption, string $scheme, bool $autoTls) {
    $config = MailSetting::factory()->make(['encryption' => $encryption])->mailerConfig();

    expect($config)
        ->scheme->toBe($scheme)
        ->auto_tls->toBe($autoTls);
})->with([
    'STARTTLS' => [SmtpEncryption::Tls, 'smtp', true],
    'SSL/TLS' => [SmtpEncryption::Ssl, 'smtps', true],
    'none' => [SmtpEncryption::None, 'smtp', false],
]);
