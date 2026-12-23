<?php

namespace App\Enums;

/**
 * How many rooms someone who books a demo says they manage.
 */
enum RoomCount: string
{
    case UpTo50 = 'up_to_1000';
    case From51To200 = '1001_to_5000';
    case From201To500 = '5001_to_10000';
    case Over500 = 'over_10000';

    /**
     * The range as the form and the admin panel show it.
     */
    public function label(): string
    {
        return match ($this) {
            self::UpTo50 => 'Up to 1000 rooms',
            self::From51To200 => '1001–5000 rooms',
            self::From201To500 => '5001–10000 rooms',
            self::Over500 => 'Over 10000 rooms',
        };
    }

    /**
     * Every range with its label, smallest first, for the admin panel's filters.
     *
     * @return list<array{value: string, label: string}>
     */
    public static function options(): array
    {
        return array_map(fn (self $rooms): array => ['value' => $rooms->value, 'label' => $rooms->label()], self::cases());
    }
}
