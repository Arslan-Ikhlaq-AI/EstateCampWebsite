<?php

namespace App\Http\Requests\Admin;

use App\Enums\SmtpEncryption;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

/**
 * The SMTP account the website sends from. The server, port and sender are
 * needed only while it is switched on; a blank password keeps the saved one.
 */
class UpdateMailSettingsRequest extends FormRequest
{
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'enabled' => ['required', 'boolean'],
            'host' => ['nullable', 'required_if_accepted:enabled', 'string', 'max:255'],
            'port' => ['nullable', 'required_if_accepted:enabled', 'integer', 'between:1,65535'],
            'encryption' => ['required', Rule::enum(SmtpEncryption::class)],
            'username' => ['nullable', 'string', 'max:255'],
            'password' => ['nullable', 'string', 'max:255'],
            'from_address' => ['nullable', 'required_if_accepted:enabled', 'email', 'max:255'],
            'from_name' => ['nullable', 'string', 'max:120'],
            'send_confirmation' => ['required', 'boolean'],
        ];
    }

    /**
     * Get custom messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'host.required_if_accepted' => 'Enter the SMTP server, such as smtp.gmail.com.',
            'port.required_if_accepted' => 'Enter the port, usually 587 or 465.',
            'port.between' => 'Enter a port between 1 and 65535.',
            'from_address.required_if_accepted' => 'Enter the address emails are sent from.',
            'from_address.email' => 'Enter a valid email address.',
        ];
    }
}
