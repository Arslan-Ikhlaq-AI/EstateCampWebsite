<?php

namespace Database\Factories;

use App\Enums\DemoRequestStatus;
use App\Enums\RoomCount;
use App\Models\DemoRequest;
use DateTimeInterface;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<DemoRequest>
 */
class DemoRequestFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'email' => fake()->unique()->safeEmail(),
            'phone' => '+971 5'.fake()->numerify('# ### ####'),
            'company' => fake()->company(),
            'rooms' => fake()->randomElement(RoomCount::cases()),
            'message' => fake()->optional(0.7)->sentence(14),
            'status' => DemoRequestStatus::New,
        ];
    }

    /**
     * Opened by someone on the team.
     */
    public function read(): static
    {
        return $this->state(fn (array $attributes) => [
            'read_at' => now(),
        ]);
    }

    /**
     * Contacted by the team.
     */
    public function contacted(): static
    {
        return $this->read()->state(fn (array $attributes) => [
            'status' => DemoRequestStatus::Contacted,
            'contacted_at' => now(),
        ]);
    }

    /**
     * With a demo booked, three days from now unless `$at` says when.
     */
    public function scheduled(?DateTimeInterface $at = null): static
    {
        return $this->contacted()->state(fn (array $attributes) => [
            'status' => DemoRequestStatus::Scheduled,
            'scheduled_at' => $at ?? now()->addDays(3)->setTime(11, 0),
        ]);
    }

    /**
     * Became a customer.
     */
    public function won(): static
    {
        return $this->contacted()->state(fn (array $attributes) => [
            'status' => DemoRequestStatus::Won,
        ]);
    }

    /**
     * Did not go ahead.
     */
    public function lost(): static
    {
        return $this->contacted()->state(fn (array $attributes) => [
            'status' => DemoRequestStatus::Lost,
        ]);
    }
}
