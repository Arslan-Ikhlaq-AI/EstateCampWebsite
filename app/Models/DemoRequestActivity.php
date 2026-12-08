<?php

namespace App\Models;

use App\Enums\DemoRequestActivityType;
use Database\Factories\DemoRequestActivityFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * One entry on a demo request's timeline: it came in, an email went out
 * (or could not), its status changed, or someone on the team left a note.
 *
 * @property DemoRequestActivityType $type
 * @property array<string, mixed>|null $properties
 */
#[Fillable(['type', 'user_id', 'body', 'properties'])]
class DemoRequestActivity extends Model
{
    /** @use HasFactory<DemoRequestActivityFactory> */
    use HasFactory;

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'type' => DemoRequestActivityType::class,
            'properties' => 'array',
        ];
    }

    /**
     * The request this entry belongs to.
     *
     * @return BelongsTo<DemoRequest, $this>
     */
    public function demoRequest(): BelongsTo
    {
        return $this->belongsTo(DemoRequest::class);
    }

    /**
     * The team member who did it, if it was not the website itself.
     *
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
