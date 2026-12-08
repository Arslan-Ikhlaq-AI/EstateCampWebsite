<?php

namespace App\Enums;

/**
 * How many rooms someone who books a demo says they manage.
 */
enum RoomCount: string
{
    case UpTo50 = 'up_to_50';
    case From51To200 = '51_to_200';
    case From201To500 = '201_to_500';
    case Over500 = 'over_500';

    /**
     * The range as the form and the admin panel show it.
     */
    public function label(): string
    {
        return match ($this) {
            self::UpTo50 => 'Up to 50 rooms',
            self::From51To200 => '51–200 rooms',
            self::From201To500 => '201–500 rooms',
            self::Over500 => 'Over 500 rooms',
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
