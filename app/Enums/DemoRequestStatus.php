<?php

namespace App\Enums;

/**
 * Where a demo request stands with the sales team: it comes in as new, is
 * contacted, gets a demo booked, and ends as a customer won or a lead lost.
 */
enum DemoRequestStatus: string
{
    case New = 'new';
    case Contacted = 'contacted';
    case Scheduled = 'scheduled';
    case Won = 'won';
    case Lost = 'lost';

    /**
     * The status as the admin panel and emails name it.
     */
    public function label(): string
    {
        return match ($this) {
            self::New => 'New',
            self::Contacted => 'Contacted',
            self::Scheduled => 'Demo scheduled',
            self::Won => 'Won',
            self::Lost => 'Lost',
        };
    }

    /**
     * Whether the team has finished with a request in this status.
     */
    public function isClosed(): bool
    {
        return in_array($this, [self::Won, self::Lost], true);
    }

    /**
     * Every status with its label, in pipeline order, for the admin panel's pickers.
     *
     * @return list<array{value: string, label: string}>
     */
    public static function options(): array
    {
        return array_map(fn (self $status): array => ['value' => $status->value, 'label' => $status->label()], self::cases());
    }
}
