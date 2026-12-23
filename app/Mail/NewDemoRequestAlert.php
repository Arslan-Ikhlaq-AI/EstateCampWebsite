<?php

namespace App\Mail;

use App\Models\DemoRequest;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

/**
 * Tells the team someone booked a demo: who, from which company, how to
 * reach them, and a link to the request in the admin panel. Replying
 * answers the person who asked.
 */
class NewDemoRequestAlert extends Mailable
{
    use Queueable, SerializesModels;

    /**
     * Create a new message instance.
     */
    public function __construct(public DemoRequest $demoRequest) {}

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        return new Envelope(
            replyTo: [new Address($this->demoRequest->email, $this->demoRequest->name)],
            subject: "New demo request: {$this->demoRequest->company}",
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            view: 'mail.new-demo-request',
            text: 'mail.new-demo-request-text',
            with: [
                'receivedAt' => $this->demoRequest->created_at
                    ->timezone(config('estatecamp.timezone'))
                    ->format('l j F Y, g:i A').' ('.config('estatecamp.timezone_label').')',
                'adminUrl' => route('admin.demo-requests.show', $this->demoRequest),
            ],
        );
    }
}
