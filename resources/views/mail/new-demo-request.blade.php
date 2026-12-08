@php
    $firstName = strtok(trim($demoRequest->name), ' ') ?: $demoRequest->name;
    $rows = [
        'Name' => e($demoRequest->name),
        'Company' => e($demoRequest->company),
        'Email' => '<a href="mailto:'.e($demoRequest->email).'" style="color:#2554c7; text-decoration:none;">'.e($demoRequest->email).'</a>',
        'Phone' => '<a href="tel:'.e(preg_replace('/[^0-9+]/', '', $demoRequest->phone)).'" style="color:#2554c7; text-decoration:none;">'.e($demoRequest->phone).'</a>',
        'Size' => e($demoRequest->rooms->label()),
        'Received' => e($receivedAt),
    ];
@endphp
<x-mail.layout :message="$message" :preheader="$demoRequest->name.' from '.$demoRequest->company.' booked a demo ('.$demoRequest->rooms->label().').'">
    <span style="display:inline-block; padding:4px 12px; border-radius:999px; background-color:#e6f6fc; color:#0b72a8; font-size:12px; font-weight:700; letter-spacing:0.6px; text-transform:uppercase;">New demo request</span>

    <h1 style="margin:18px 0 6px; font-size:24px; line-height:1.3; font-weight:700; letter-spacing:-0.4px; color:#000851;">{{ $demoRequest->company }} wants a demo</h1>
    <p style="margin:0 0 24px; color:#475569;">{{ $demoRequest->name }} booked a demo on the website. Reply to this email to answer {{ $firstName }} directly.</p>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e2e8f0; border-radius:12px; border-collapse:separate;">
        @foreach ($rows as $label => $value)
            <tr>
                <td style="padding:11px 16px; width:96px; font-size:13px; color:#64748b; vertical-align:top; {{ $loop->last ? '' : 'border-bottom:1px solid #eef2f6;' }}">{{ $label }}</td>
                <td style="padding:11px 16px; font-size:14px; font-weight:600; color:#0f172a; vertical-align:top; {{ $loop->last ? '' : 'border-bottom:1px solid #eef2f6;' }}">{!! $value !!}</td>
            </tr>
        @endforeach
    </table>

    @if (filled($demoRequest->message))
        <p style="margin:24px 0 8px; font-size:13px; font-weight:700; color:#000851;">What they want to see</p>
        <div style="padding:14px 16px; border-left:3px solid #1cb5e0; background-color:#f4f9fd; border-radius:0 10px 10px 0; color:#334155; white-space:pre-line;">{{ $demoRequest->message }}</div>
    @endif

    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:28px;">
        <tr>
            <td style="border-radius:10px; background-color:#2554c7;">
                <a href="{{ $adminUrl }}" style="display:inline-block; padding:12px 22px; font-size:14px; font-weight:700; color:#ffffff; text-decoration:none; border-radius:10px;">Open in the admin panel &rarr;</a>
            </td>
            <td style="width:10px;"></td>
            <td style="border-radius:10px; border:1px solid #cbd5e1;">
                <a href="mailto:{{ $demoRequest->email }}" style="display:inline-block; padding:11px 20px; font-size:14px; font-weight:600; color:#0f172a; text-decoration:none; border-radius:10px;">Email {{ $firstName }}</a>
            </td>
        </tr>
    </table>

    <x-slot:footer>
        <p style="margin:0;">You get this email because your address is in DEMO_REQUEST_NOTIFY_EMAILS on the EstateCamp website.</p>
    </x-slot:footer>
</x-mail.layout>
