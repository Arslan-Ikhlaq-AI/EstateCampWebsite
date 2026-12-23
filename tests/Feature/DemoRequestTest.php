<?php

use App\Enums\DemoRequestActivityType;
use App\Enums\DemoRequestStatus;
use App\Enums\RoomCount;
use App\Mail\DemoRequestConfirmation;
use App\Mail\NewDemoRequestAlert;
use App\Models\DemoRequest;
use App\Models\MailSetting;
use Illuminate\Support\Facades\Exceptions;
use Illuminate\Support\Facades\Mail;
use Symfony\Component\Mailer\Exception\TransportException;
use Symfony\Component\Mailer\Exception\UnexpectedResponseException;
use Symfony\Component\Mailer\SentMessage;
use Symfony\Component\Mailer\Transport\AbstractTransport;

beforeEach(function () {
    config(['estatecamp.demo_requests.notify' => ['sales@estatecamp.test', 'Ops@EstateCamp.test', 'not-an-email']]);
});

/**
 * What someone fills in on the "Book a demo" form.
 *
 * @return array<string, string|null>
 */
function demoForm(array $overrides = []): array
{
    return [
        'name' => 'Omar Haddad',
        'email' => 'omar@gulfbuilders.test',
        'phone' => '+971 50 123 4567',
        'company' => 'Gulf Builders',
        'rooms' => '1001_to_5000',
        'message' => 'We run two camps in Jebel Ali.',
        'website' => null,
        ...$overrides,
    ];
}

test('a demo request is saved for the admin panel as new and unread', function () {
    Mail::fake();

    $this->from('/')
        ->post(route('demo-requests.store'), demoForm())
        ->assertRedirect('/')
        ->assertSessionHasNoErrors();

    $demoRequest = DemoRequest::sole();

    expect($demoRequest)
        ->name->toBe('Omar Haddad')
        ->email->toBe('omar@gulfbuilders.test')
        ->company->toBe('Gulf Builders')
        ->rooms->toBe(RoomCount::From51To200)
        ->message->toBe('We run two camps in Jebel Ali.')
        ->status->toBe(DemoRequestStatus::New)
        ->isUnread()->toBeTrue();

    expect($demoRequest->activities()->pluck('type')->all())->toContain(DemoRequestActivityType::Received);
});

test('everyone listed in the environment gets their own alert, and the requester gets a confirmation', function () {
    Mail::fake();

    $this->from('/')->post(route('demo-requests.store'), demoForm());

    $demoRequest = DemoRequest::sole();

    Mail::assertSent(NewDemoRequestAlert::class, 2);

    foreach (['sales@estatecamp.test', 'ops@estatecamp.test'] as $address) {
        Mail::assertSent(NewDemoRequestAlert::class, fn (NewDemoRequestAlert $mail) => $mail->hasTo($address)
            && count($mail->to) === 1
            && $mail->hasReplyTo('omar@gulfbuilders.test')
            && $mail->demoRequest->is($demoRequest));
    }

    Mail::assertSent(DemoRequestConfirmation::class, fn (DemoRequestConfirmation $mail) => $mail->hasTo('omar@gulfbuilders.test')
        && $mail->hasReplyTo('sales@estatecamp.test'));

    expect($demoRequest->activities()->where('type', DemoRequestActivityType::EmailSent)->pluck('properties')->all())->toEqualCanonicalizing([
        ['audience' => 'team', 'recipients' => ['sales@estatecamp.test', 'ops@estatecamp.test']],
        ['audience' => 'requester', 'recipients' => ['omar@gulfbuilders.test']],
    ]);
});

test('the emails carry the logo inside them, so it shows where mail clients hold back images from the web', function () {
    $demoRequest = DemoRequest::factory()->create();

    Mail::to('omar@gulfbuilders.test')->send(new DemoRequestConfirmation($demoRequest));
    Mail::to('sales@estatecamp.test')->send(new NewDemoRequestAlert($demoRequest));

    $emails = Mail::mailer('array')->getSymfonyTransport()->messages()->map->getOriginalMessage();

    expect($emails)->toHaveCount(2)->each(fn ($email) => $email
        ->getHtmlBody()->toContain('src="cid:')->not->toContain('/images/brand/')
        ->and(collect($email->value->getAttachments())->map->getFilename()->all())->toBe(['estatecamp-mark-email.png']));
});

test('the emails go out through the SMTP account saved in the admin panel', function () {
    Mail::fake();
    MailSetting::factory()->create();

    $this->from('/')->post(route('demo-requests.store'), demoForm());

    Mail::assertSent(NewDemoRequestAlert::class, fn (NewDemoRequestAlert $mail) => $mail->mailer === MailSetting::MAILER);
    expect(config('mail.mailers.'.MailSetting::MAILER))
        ->host->toBe('smtp.estatecamp.test')
        ->password->toBe('smtp-secret')
        ->from->toBe(['address' => 'hello@estatecamp.test', 'name' => 'EstateCamp']);
});

test('no confirmation is sent when the mail settings turn it off', function () {
    Mail::fake();
    MailSetting::factory()->create(['send_confirmation' => false]);

    $this->from('/')->post(route('demo-requests.store'), demoForm());

    Mail::assertSent(NewDemoRequestAlert::class);
    Mail::assertNotSent(DemoRequestConfirmation::class);
});

test('a request is still saved when the mail server fails, and the failure is on its timeline', function () {
    Exceptions::fake();
    Mail::shouldReceive('mailer')->andThrow(new TransportException('Connection could not be established with host "smtp.estatecamp.test".'));

    $this->from('/')
        ->post(route('demo-requests.store'), demoForm())
        ->assertRedirect('/')
        ->assertSessionHasNoErrors();

    $failures = DemoRequest::sole()->activities()->where('type', DemoRequestActivityType::EmailFailed)->get();

    expect($failures)->toHaveCount(2)
        ->and($failures->first()->body)->toContain('Connection could not be established')
        ->and($failures->firstWhere('properties.audience', 'team')->properties['recipients'])->toBe(['sales@estatecamp.test', 'ops@estatecamp.test']);

    // The unreachable server is tried once for the team, not once for each of them.
    Exceptions::assertReportedCount(2);
});

test('an address the mail server turns away doesn’t stop the rest of the team getting the alert', function () {
    Exceptions::fake();

    $transport = new class extends AbstractTransport
    {
        /** @var list<string> */
        public array $delivered = [];

        protected function doSend(SentMessage $message): void
        {
            foreach ($message->getEnvelope()->getRecipients() as $recipient) {
                if ($recipient->getAddress() === 'ops@estatecamp.test') {
                    throw new UnexpectedResponseException('Expected response code "250/251/252" but got code "550", with message "550 5.1.1 Mailbox does not exist".');
                }

                $this->delivered[] = $recipient->getAddress();
            }
        }

        public function __toString(): string
        {
            return 'picky://';
        }
    };

    Mail::extend('picky', fn () => $transport);
    config(['mail.default' => 'picky', 'mail.mailers.picky' => ['transport' => 'picky']]);
    config(['estatecamp.demo_requests.notify' => ['ops@estatecamp.test', 'sales@estatecamp.test', 'ceo@estatecamp.test']]);

    $this->from('/')->post(route('demo-requests.store'), demoForm());

    $demoRequest = DemoRequest::sole();
    $sent = $demoRequest->activities()->where('type', DemoRequestActivityType::EmailSent)->get();
    $failure = $demoRequest->activities()->where('type', DemoRequestActivityType::EmailFailed)->sole();

    expect($transport->delivered)->toBe(['sales@estatecamp.test', 'ceo@estatecamp.test', 'omar@gulfbuilders.test'])
        ->and($sent->firstWhere('properties.audience', 'team')->properties['recipients'])->toBe(['sales@estatecamp.test', 'ceo@estatecamp.test'])
        ->and($failure->properties)->toBe(['audience' => 'team', 'recipients' => ['ops@estatecamp.test']])
        ->and($failure->body)->toContain('Mailbox does not exist');

    Exceptions::assertReportedCount(1);
});

test('a demo request with mistakes is shown back on the form and never saved', function () {
    Mail::fake();

    $this->from('/')
        ->post(route('demo-requests.store'), demoForm([
            'name' => '',
            'email' => 'not-an-email',
            'phone' => 'call me',
            'rooms' => 'thousands',
        ]))
        ->assertRedirect('/')
        ->assertSessionHasErrors([
            'name' => 'Enter your name.',
            'email' => 'Enter a valid email address.',
            'phone' => 'Enter a phone number with digits, spaces, + or brackets.',
            'rooms' => 'Choose how many rooms you manage.',
        ]);

    expect(DemoRequest::count())->toBe(0);
    Mail::assertNothingSent();
});

test('a bot that fills in the hidden website field is quietly ignored', function () {
    Mail::fake();

    $this->from('/')
        ->post(route('demo-requests.store'), demoForm(['website' => 'https://spam.test']))
        ->assertRedirect('/')
        ->assertSessionHasNoErrors();

    expect(DemoRequest::count())->toBe(0);
    Mail::assertNothingSent();
});
