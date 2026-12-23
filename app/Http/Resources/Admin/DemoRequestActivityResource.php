<?php

namespace App\Http\Resources\Admin;

use App\Enums\DemoRequestActivityType;
use App\Enums\DemoRequestStatus;
use App\Models\DemoRequestActivity;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Carbon;

/**
 * One entry of a demo request's timeline, told in a sentence.
 *
 * @mixin DemoRequestActivity
 */
class DemoRequestActivityResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'type' => $this->type->value,
            'title' => $this->title(),
            'body' => $this->body,
            'recipients' => $this->properties['recipients'] ?? [],
            'by' => $this->user?->name,
            'at' => DemoRequestResource::moment($this->created_at),
        ];
    }

    /**
     * What happened, in a sentence.
     */
    private function title(): string
    {
        $properties = $this->properties ?? [];
        $recipients = count($properties['recipients'] ?? []);
        $people = $recipients === 1 ? '1 person' : "{$recipients} people";
        $isForTeam = ($properties['audience'] ?? null) === 'team';

        return match ($this->type) {
            DemoRequestActivityType::Received => 'Request received from the website',
            DemoRequestActivityType::Note => 'Note added',
            DemoRequestActivityType::EmailSent => $isForTeam
                ? "Alert emailed to the team ({$people})"
                : 'Confirmation emailed to the requester',
            DemoRequestActivityType::EmailFailed => $isForTeam
                ? "Alert could not be sent to {$people} in the team"
                : 'Confirmation could not be sent to the requester',
            DemoRequestActivityType::StatusChanged => $this->statusTitle($properties),
        };
    }

    /**
     * The sentence for a status change: moved along, or the demo booked or moved.
     *
     * @param  array<string, mixed>  $properties
     */
    private function statusTitle(array $properties): string
    {
        $to = DemoRequestStatus::tryFrom((string) ($properties['to'] ?? ''));
        $from = DemoRequestStatus::tryFrom((string) ($properties['from'] ?? ''));
        $scheduledAt = isset($properties['scheduled_at'])
            ? Carbon::parse($properties['scheduled_at'])->timezone(config('estatecamp.timezone'))->format('D j M, g:i A')
            : null;

        return match (true) {
            $to === DemoRequestStatus::Scheduled && ($properties['rescheduled'] ?? false) => "Demo moved to {$scheduledAt}",
            $to === DemoRequestStatus::Scheduled && $scheduledAt !== null => "Demo scheduled for {$scheduledAt}",
            default => 'Moved from '.($from?->label() ?? 'unknown').' to '.($to?->label() ?? 'unknown'),
        };
    }
}
