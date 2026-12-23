<?php

namespace App\Enums;

/**
 * What happened to a demo request, as its timeline in the admin panel shows it.
 */
enum DemoRequestActivityType: string
{
    case Received = 'received';
    case StatusChanged = 'status_changed';
    case Note = 'note';
    case EmailSent = 'email_sent';
    case EmailFailed = 'email_failed';
}
