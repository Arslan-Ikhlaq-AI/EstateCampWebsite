<?php

namespace App\Enums;

/**
 * How the SMTP connection is secured. Mail providers name the port to use
 * with each: 587 for STARTTLS, 465 for SSL/TLS.
 */
enum SmtpEncryption: string
{
    case Tls = 'tls';
    case Ssl = 'ssl';
    case None = 'none';

    /**
     * The option as the mail settings page names it.
     */
    public function label(): string
    {
        return match ($this) {
            self::Tls => 'STARTTLS (port 587)',
            self::Ssl => 'SSL/TLS (port 465)',
            self::None => 'None (not recommended)',
        };
    }

    /**
     * The scheme Symfony Mailer connects with: smtps opens the connection
     * encrypted, smtp upgrades it with STARTTLS where the server offers it.
     */
    public function scheme(): string
    {
        return $this === self::Ssl ? 'smtps' : 'smtp';
    }

    /**
     * Every option with its label, for the mail settings page.
     *
     * @return list<array{value: string, label: string}>
     */
    public static function options(): array
    {
        return array_map(fn (self $encryption): array => ['value' => $encryption->value, 'label' => $encryption->label()], self::cases());
    }
}
