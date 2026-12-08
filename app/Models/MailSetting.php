<?php

namespace App\Models;

use App\Enums\SmtpEncryption;
use Database\Factories\MailSettingFactory;
use Illuminate\Contracts\Mail\Mailer;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Mail;

/**
 * The SMTP account the website sends its emails from, kept on the admin
 * panel's mail settings page in a single row. While it is switched off or
 * incomplete, emails go out through the MAIL_* settings in .env instead.
 *
 * @property SmtpEncryption $encryption
 */
#[Fillable(['enabled', 'host', 'port', 'encryption', 'username', 'password', 'from_address', 'from_name', 'send_confirmation'])]
#[Hidden(['password'])]
class MailSetting extends Model
{
    /** @use HasFactory<MailSettingFactory> */
    use HasFactory;

    /**
     * The name the saved SMTP account is registered under in the mail manager.
     */
    public const MAILER = 'estatecamp';

    /**
     * The model's default values for attributes.
     *
     * @var array<string, mixed>
     */
    protected $attributes = [
        'enabled' => false,
        'port' => 587,
        'encryption' => 'tls',
        'send_confirmation' => true,
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'enabled' => 'boolean',
            'port' => 'integer',
            'encryption' => SmtpEncryption::class,
            'password' => 'encrypted',
            'send_confirmation' => 'boolean',
        ];
    }

    /**
     * The saved settings, or the defaults when none have been saved yet.
     */
    public static function current(): self
    {
        return static::query()->first() ?? new static;
    }

    /**
     * Whether emails go out through this SMTP account: it is switched on and
     * has a server, a port and an address to send from.
     */
    public function isActive(): bool
    {
        return $this->enabled && filled($this->host) && filled($this->port) && filled($this->from_address);
    }

    /**
     * The mailer to send with: this SMTP account while it is active,
     * otherwise the default mailer from .env.
     */
    public function mailer(): Mailer
    {
        if (! $this->isActive()) {
            return Mail::mailer();
        }

        config(['mail.mailers.'.self::MAILER => $this->mailerConfig()]);
        Mail::purge(self::MAILER);

        return Mail::mailer(self::MAILER);
    }

    /**
     * The account as a Laravel SMTP mailer's configuration. The site greets
     * the mail server as its own domain rather than as [127.0.0.1], which
     * receiving servers read as a sign of a misconfigured sender.
     *
     * @return array{transport: string, scheme: string, host: string|null, port: int|null, username: string|null, password: string|null, timeout: int, auto_tls: bool, local_domain: string, from: array{address: string|null, name: string}}
     */
    public function mailerConfig(): array
    {
        return [
            'transport' => 'smtp',
            'scheme' => $this->encryption->scheme(),
            'host' => $this->host,
            'port' => $this->port,
            'username' => $this->username,
            'password' => $this->password,
            'timeout' => 15,
            'auto_tls' => $this->encryption !== SmtpEncryption::None,
            'local_domain' => parse_url((string) config('app.url'), PHP_URL_HOST) ?: 'localhost',
            'from' => [
                'address' => $this->from_address,
                'name' => $this->from_name ?: (string) config('app.name'),
            ],
        ];
    }
}
