@php
    $steps = [
        ['We get in touch', 'Someone from our team contacts you to find a time that suits you.'],
        ['We show you EstateCamp', 'Rooms, contracts, cheques, quotations and payments, on a company like yours.'],
        ['We answer your questions', 'On pricing, setting up your team and moving your records in.'],
    ];
@endphp
<x-mail.layout :message="$message" preheader="Thank you for booking a demo. Here is what happens next.">
    <h1 style="margin:0 0 10px; font-size:24px; line-height:1.3; font-weight:700; letter-spacing:-0.4px; color:#000851;">Thank you, {{ $firstName }}. Your demo request is in.</h1>
    <p style="margin:0 0 26px; color:#475569;">We will contact you at <strong style="color:#0f172a;">{{ $demoRequest->email }}</strong> or <strong style="color:#0f172a;">{{ $demoRequest->phone }}</strong> to arrange your demo.</p>

    <p style="margin:0 0 12px; font-size:13px; font-weight:700; letter-spacing:0.6px; text-transform:uppercase; color:#0b72a8;">What happens next</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
        @foreach ($steps as [$title, $text])
            <tr>
                <td style="width:40px; padding:0 0 16px; vertical-align:top;">
                    <div style="width:28px; height:28px; line-height:28px; border-radius:999px; background-color:#e6f6fc; color:#0b72a8; font-size:13px; font-weight:700; text-align:center;">{{ $loop->iteration }}</div>
                </td>
                <td style="padding:2px 0 16px; vertical-align:top;">
                    <p style="margin:0; font-size:15px; font-weight:700; color:#0f172a;">{{ $title }}</p>
                    <p style="margin:2px 0 0; font-size:14px; color:#64748b;">{{ $text }}</p>
                </td>
            </tr>
        @endforeach
    </table>

    <p style="margin:12px 0 10px; font-size:13px; font-weight:700; letter-spacing:0.6px; text-transform:uppercase; color:#0b72a8;">What you told us</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e2e8f0; border-radius:12px; border-collapse:separate;">
        <tr>
            <td style="padding:11px 16px; width:96px; font-size:13px; color:#64748b; border-bottom:1px solid #eef2f6;">Company</td>
            <td style="padding:11px 16px; font-size:14px; font-weight:600; color:#0f172a; border-bottom:1px solid #eef2f6;">{{ $demoRequest->company }}</td>
        </tr>
        <tr>
            <td style="padding:11px 16px; font-size:13px; color:#64748b; {{ filled($demoRequest->message) ? 'border-bottom:1px solid #eef2f6;' : '' }}">Size</td>
            <td style="padding:11px 16px; font-size:14px; font-weight:600; color:#0f172a; {{ filled($demoRequest->message) ? 'border-bottom:1px solid #eef2f6;' : '' }}">{{ $demoRequest->rooms->label() }}</td>
        </tr>
        @if (filled($demoRequest->message))
            <tr>
                <td style="padding:11px 16px; font-size:13px; color:#64748b; vertical-align:top;">Message</td>
                <td style="padding:11px 16px; font-size:14px; color:#0f172a; white-space:pre-line;">{{ $demoRequest->message }}</td>
            </tr>
        @endif
    </table>

    <p style="margin:26px 0 0; color:#475569;">Anything to add? Just reply to this email.</p>
    <p style="margin:18px 0 0; color:#0f172a;">The EstateCamp team</p>

    <x-slot:footer>
        <p style="margin:0;">You get this email because you booked a demo on the EstateCamp website.</p>
    </x-slot:footer>
</x-mail.layout>
