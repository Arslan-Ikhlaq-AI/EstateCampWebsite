<?php

namespace App\Http\Requests\Admin;

use App\Enums\DemoRequestStatus;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

/**
 * Moving a demo request along the pipeline, with the demo's date and time
 * when one is booked.
 */
class UpdateDemoRequestRequest extends FormRequest
{
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'status' => ['required', 'string', Rule::enum(DemoRequestStatus::class)],
            'scheduled_at' => ['nullable', 'required_if:status,'.DemoRequestStatus::Scheduled->value, 'date'],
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
            'status.enum' => 'Choose a status.',
            'scheduled_at.required_if' => 'Choose when the demo is.',
            'scheduled_at.date' => 'Choose when the demo is.',
        ];
    }
}
