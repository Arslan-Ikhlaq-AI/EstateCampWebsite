<?php

namespace App\Mail;

use App\Models\DemoRequest;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

/**
 * Lets the person who booked a demo know their request arrived, repeats
 * what they told us, and says what happens next. Replying reaches the team.
 */
class DemoRequestConfirmation extends Mailable
{
    use Queueable, SerializesModels;

    /**
     * Create a new message instance.
     */
    public function __construct(public DemoRequest $demoRequest, public ?string $teamAddress = null) {}

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        return new Envelope(
            replyTo: $this->teamAddress ? [$this->teamAddress] : [],
            subject: 'We’ve received your EstateCamp demo request',
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            view: 'mail.demo-request-confirmation',
            text: 'mail.demo-request-confirmation-text',
            with: [
                'firstName' => strtok(trim($this->demoRequest->name), ' ') ?: $this->demoRequest->name,
            ],
        );
    }
}
