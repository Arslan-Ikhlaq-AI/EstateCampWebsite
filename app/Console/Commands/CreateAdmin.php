<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Validator;

use function Laravel\Prompts\password;
use function Laravel\Prompts\text;

/**
 * Adds someone to the admin panel, or sets a new password for an admin who
 * already has an account. The panel has no sign-up page: this is the way in.
 */
#[Signature('admin:create {--name= : Their name} {--email= : The email they sign in with} {--password= : Their password (asked for when left out)}')]
#[Description('Add an admin to the admin panel, or reset an admin’s password')]
class CreateAdmin extends Command
{
    /**
     * Execute the console command.
     */
    public function handle(): int
    {
        $email = $this->option('email') ?: text('Email', required: true, validate: fn (string $value) => filter_var($value, FILTER_VALIDATE_EMAIL) ? null : 'Enter a valid email address.');
        $existing = User::query()->where('email', $email)->first();
        $name = $this->option('name') ?: ($existing->name ?? text('Name', required: true));
        $password = $this->option('password') ?: password('Password', required: true, validate: fn (string $value) => mb_strlen($value) >= 10 ? null : 'Use at least 10 characters.', hint: 'At least 10 characters.');

        $validator = Validator::make(compact('name', 'email', 'password'), [
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255'],
            'password' => ['required', 'string', 'min:10'],
        ]);

        if ($validator->fails()) {
            foreach ($validator->errors()->all() as $error) {
                $this->components->error($error);
            }

            return self::FAILURE;
        }

        User::query()->updateOrCreate(['email' => $email], ['name' => $name, 'password' => $password]);

        $this->components->info($existing
            ? "{$email}’s password was changed."
            : "{$name} can now sign in at ".route('admin.login').'.');

        return self::SUCCESS;
    }
}
