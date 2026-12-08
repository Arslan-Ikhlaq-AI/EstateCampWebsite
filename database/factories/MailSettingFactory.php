<?php

namespace Database\Factories;

use App\Enums\SmtpEncryption;
use App\Models\MailSetting;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<MailSetting>
 */
class MailSettingFactory extends Factory
{
    /**
     * Define the model's default state: a working SMTP account, switched on.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'enabled' => true,
            'host' => 'smtp.estatecamp.test',
            'port' => 587,
            'encryption' => SmtpEncryption::Tls,
            'username' => 'hello@estatecamp.test',
            'password' => 'smtp-secret',
            'from_address' => 'hello@estatecamp.test',
            'from_name' => 'EstateCamp',
            'send_confirmation' => true,
        ];
    }

    /**
     * Saved but switched off, so emails go out through .env.
     */
    public function disabled(): static
    {
        return $this->state(fn (array $attributes) => [
            'enabled' => false,
        ]);
    }
}
