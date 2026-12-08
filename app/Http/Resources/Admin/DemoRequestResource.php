<?php

namespace App\Http\Resources\Admin;

use App\Models\DemoRequest;
use Carbon\CarbonInterface;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * A demo request as the admin panel shows it, its times in the team's
 * timezone and its phone number ready to call or open in WhatsApp.
 *
 * @mixin DemoRequest
 */
class DemoRequestResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $digits = preg_replace('/\D/', '', $this->phone);

        return [
            'id' => $this->id,
            'name' => $this->name,
            'email' => $this->email,
            'phone' => $this->phone,
            'phone_href' => 'tel:'.preg_replace('/[^0-9+]/', '', $this->phone),
            'whatsapp_url' => 'https://wa.me/'.$digits,
            'company' => $this->company,
            'rooms' => ['value' => $this->rooms->value, 'label' => $this->rooms->label()],
            'message' => $this->message,
            'status' => ['value' => $this->status->value, 'label' => $this->status->label()],
            'is_unread' => $this->isUnread(),
            'received_at' => self::moment($this->created_at),
            'scheduled_at' => self::moment($this->scheduled_at),
            'contacted_at' => self::moment($this->contacted_at),
        ];
    }

    /**
     * A time in the team's timezone: for display, relative to now, and in
     * the form a datetime-local input takes.
     *
     * @return array{iso: string, input: string, date: string, time: string, label: string, ago: string}|null
     */
    public static function moment(?CarbonInterface $time): ?array
    {
        if ($time === null) {
            return null;
        }

        $local = $time->copy()->timezone(config('estatecamp.timezone'));

        return [
            'iso' => $time->toIso8601String(),
            'input' => $local->format('Y-m-d\TH:i'),
            'date' => $local->format('j M Y'),
            'time' => $local->format('g:i A'),
            'label' => $local->format('D j M Y, g:i A'),
            'ago' => $time->diffForHumans(),
        ];
    }
}
