<?php

namespace App\Models;

use App\Enums\DemoRequestActivityType;
use App\Enums\DemoRequestStatus;
use App\Enums\RoomCount;
use Carbon\CarbonInterface;
use Database\Factories\DemoRequestFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * Someone who booked a demo on the website: who they are, how to reach
 * them, how many rooms they run and what they want to see. The team
 * follows each one up in the admin panel, from new to won or lost, and
 * every step lands on its timeline.
 *
 * @property DemoRequestStatus $status
 * @property RoomCount $rooms
 * @property CarbonInterface|null $scheduled_at
 * @property CarbonInterface|null $contacted_at
 * @property CarbonInterface|null $read_at
 */
#[Fillable(['name', 'email', 'phone', 'company', 'rooms', 'message'])]
class DemoRequest extends Model
{
    /** @use HasFactory<DemoRequestFactory> */
    use HasFactory;

    /**
     * The model's default values for attributes.
     *
     * @var array<string, mixed>
     */
    protected $attributes = [
        'status' => 'new',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'status' => DemoRequestStatus::class,
            'rooms' => RoomCount::class,
            'scheduled_at' => 'datetime',
            'contacted_at' => 'datetime',
            'read_at' => 'datetime',
        ];
    }

    /**
     * The request's timeline, newest first.
     *
     * @return HasMany<DemoRequestActivity, $this>
     */
    public function activities(): HasMany
    {
        return $this->hasMany(DemoRequestActivity::class)->latest()->latest('id');
    }

    /**
     * The team members a new request is emailed to: the valid addresses in
     * DEMO_REQUEST_NOTIFY_EMAILS, each once.
     *
     * @return list<string>
     */
    public static function notificationRecipients(): array
    {
        $addresses = array_filter(
            (array) config('estatecamp.demo_requests.notify', []),
            fn (mixed $address): bool => is_string($address) && filter_var($address, FILTER_VALIDATE_EMAIL) !== false,
        );

        return array_values(array_unique(array_map('strtolower', $addresses)));
    }

    /**
     * Only requests whose name, company, email or phone contains `$term`.
     */
    #[Scope]
    protected function search(Builder $query, ?string $term): void
    {
        $term = trim((string) $term);

        if ($term === '') {
            return;
        }

        $like = '%'.str_replace(['\\', '%', '_'], ['\\\\', '\\%', '\\_'], $term).'%';

        $query->where(fn (Builder $query) => $query
            ->where('name', 'like', $like)
            ->orWhere('company', 'like', $like)
            ->orWhere('email', 'like', $like)
            ->orWhere('phone', 'like', $like));
    }

    /**
     * Whether nobody on the team has opened the request yet.
     */
    public function isUnread(): bool
    {
        return $this->read_at === null;
    }

    /**
     * Note that someone on the team has opened the request.
     */
    public function markAsRead(): void
    {
        if ($this->isUnread()) {
            $this->forceFill(['read_at' => now()])->saveQuietly();
        }
    }

    /**
     * Move the request to `$status`, with the demo's date when one is booked,
     * and note the change on its timeline. Back at new, it starts over.
     */
    public function moveTo(DemoRequestStatus $status, ?CarbonInterface $scheduledAt, User $user): void
    {
        $previousStatus = $this->status;
        $previousScheduledAt = $this->scheduled_at;

        $this->forceFill([
            'status' => $status,
            'scheduled_at' => match (true) {
                $status === DemoRequestStatus::New => null,
                $status === DemoRequestStatus::Scheduled => $scheduledAt,
                default => $this->scheduled_at,
            },
            'contacted_at' => $status === DemoRequestStatus::New ? null : ($this->contacted_at ?? now()),
        ]);

        if (! $this->isDirty(['status', 'scheduled_at'])) {
            return;
        }

        $this->save();

        $this->recordActivity(DemoRequestActivityType::StatusChanged, $user, properties: [
            'from' => $previousStatus->value,
            'to' => $status->value,
            'scheduled_at' => $status === DemoRequestStatus::Scheduled ? $this->scheduled_at?->toIso8601String() : null,
            'rescheduled' => $previousStatus === $status && $previousScheduledAt !== null,
        ]);
    }

    /**
     * Add an entry to the request's timeline.
     *
     * @param  array<string, mixed>|null  $properties
     */
    public function recordActivity(DemoRequestActivityType $type, ?User $user = null, ?string $body = null, ?array $properties = null): DemoRequestActivity
    {
        return $this->activities()->create([
            'type' => $type,
            'user_id' => $user?->id,
            'body' => $body,
            'properties' => $properties,
        ]);
    }
}
