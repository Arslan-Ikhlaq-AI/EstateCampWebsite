<?php

namespace Database\Factories;

use App\Enums\DemoRequestActivityType;
use App\Models\DemoRequest;
use App\Models\DemoRequestActivity;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<DemoRequestActivity>
 */
class DemoRequestActivityFactory extends Factory
{
    /**
     * Define the model's default state: a note from someone on the team.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'demo_request_id' => DemoRequest::factory(),
            'user_id' => User::factory(),
            'type' => DemoRequestActivityType::Note,
            'body' => fake()->sentence(12),
        ];
    }
}
