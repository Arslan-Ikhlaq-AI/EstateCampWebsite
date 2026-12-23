<?php

namespace App\Http\Requests;

use App\Enums\RoomCount;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

/**
 * The "Book a demo" form: who is asking, how to reach them, and how many
 * rooms they run.
 */
class StoreDemoRequestRequest extends FormRequest
{
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'string', 'email', 'max:190'],
            'phone' => ['required', 'string', 'regex:/^[0-9+()\-\s]{7,40}$/'],
            'company' => ['required', 'string', 'max:160'],
            'rooms' => ['required', 'string', Rule::enum(RoomCount::class)],
            'message' => ['nullable', 'string', 'max:2000'],
            'website' => ['nullable', 'string'],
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
            'name.required' => 'Enter your name.',
            'company.required' => 'Enter your company’s name.',
            'email.required' => 'Enter your work email.',
            'email.email' => 'Enter a valid email address.',
            'phone.required' => 'Enter a phone number.',
            'phone.regex' => 'Enter a phone number with digits, spaces, + or brackets.',
            'rooms.required' => 'Choose how many rooms you manage.',
            'rooms.enum' => 'Choose how many rooms you manage.',
        ];
    }

    /**
     * Whether a bot filled in the hidden "website" field people never see.
     */
    public function isFromBot(): bool
    {
        return $this->filled('website');
    }
}
