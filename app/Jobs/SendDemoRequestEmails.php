<?php

namespace App\Jobs;

use App\Enums\DemoRequestActivityType;
use App\Mail\DemoRequestConfirmation;
use App\Mail\NewDemoRequestAlert;
use App\Models\DemoRequest;
use App\Models\MailSetting;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Symfony\Component\Mailer\Exception\UnexpectedResponseException;
use Throwable;

/**
 * Emails a new demo request out: an alert to every team member listed in
 * DEMO_REQUEST_NOTIFY_EMAILS, each sent their own, and a confirmation to
 * the person who asked when the mail settings say so. What went out, and
 * what could not, is noted on the request's timeline.
 */
class SendDemoRequestEmails implements ShouldQueue
{
    use Queueable;

    /**
     * Create a new job instance.
     */
    public function __construct(public DemoRequest $demoRequest) {}

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        $settings = MailSetting::current();
        $recipients = DemoRequest::notificationRecipients();

        $this->alertTeam($settings, $recipients);

        if ($settings->send_confirmation) {
            $this->confirmToRequester($settings, $recipients[0] ?? null);
        }
    }

    /**
     * Email the alert to each team member on their own, so one address the
     * mail server turns away doesn't stop the others getting it. When the
     * server can't be reached or signed in to, the rest aren't tried: they
     * would only fail the same way, each after a wait.
     *
     * @param  list<string>  $recipients
     */
    private function alertTeam(MailSetting $settings, array $recipients): void
    {
        $mailer = null;
        $sent = [];
        $failures = [];

        foreach ($recipients as $position => $recipient) {
            try {
                $mailer ??= $settings->mailer();
                $mailer->to($recipient)->send(new NewDemoRequestAlert($this->demoRequest));
                $sent[] = $recipient;
            } catch (Throwable $exception) {
                report($exception);

                if ($exception instanceof UnexpectedResponseException) {
                    $failures[$recipient] = $exception->getMessage();

                    continue;
                }

                foreach (array_slice($recipients, $position) as $unsent) {
                    $failures[$unsent] = $exception->getMessage();
                }

                break;
            }
        }

        if ($sent !== []) {
            $this->demoRequest->recordActivity(
                DemoRequestActivityType::EmailSent,
                properties: ['audience' => 'team', 'recipients' => $sent],
            );
        }

        if ($failures !== []) {
            $this->demoRequest->recordActivity(
                DemoRequestActivityType::EmailFailed,
                body: $this->describeFailures($failures),
                properties: ['audience' => 'team', 'recipients' => array_keys($failures)],
            );
        }
    }

    /**
     * Thank the person who booked the demo, with replies going to the team.
     */
    private function confirmToRequester(MailSetting $settings, ?string $teamAddress): void
    {
        $properties = ['audience' => 'requester', 'recipients' => [$this->demoRequest->email]];

        try {
            $settings->mailer()
                ->to($this->demoRequest->email, $this->demoRequest->name)
                ->send(new DemoRequestConfirmation($this->demoRequest, $teamAddress));
        } catch (Throwable $exception) {
            report($exception);

            $this->demoRequest->recordActivity(DemoRequestActivityType::EmailFailed, body: $exception->getMessage(), properties: $properties);

            return;
        }

        $this->demoRequest->recordActivity(DemoRequestActivityType::EmailSent, properties: $properties);
    }

    /**
     * What went wrong, once when it was the same for everyone, else address by address.
     *
     * @param  array<string, string>  $failures
     */
    private function describeFailures(array $failures): string
    {
        if (count(array_unique($failures)) === 1) {
            return reset($failures);
        }

        return collect($failures)
            ->map(fn (string $message, string $address): string => "{$address}: {$message}")
            ->implode("\n");
    }
}
