<x-mail.layout :message="$message" preheader="Your EstateCamp email settings work.">
    <span style="display:inline-block; padding:4px 12px; border-radius:999px; background-color:#e7f8ef; color:#047857; font-size:12px; font-weight:700; letter-spacing:0.6px; text-transform:uppercase;">&#10003; Delivered</span>
    <h1 style="margin:18px 0 8px; font-size:24px; line-height:1.3; font-weight:700; letter-spacing:-0.4px; color:#000851;">Your email settings work</h1>
    <p style="margin:0 0 22px; color:#475569;">This test was sent from the EstateCamp admin panel. Demo request alerts and confirmations will go out the same way.</p>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e2e8f0; border-radius:12px; border-collapse:separate;">
        <tr>
            <td style="padding:11px 16px; width:110px; font-size:13px; color:#64748b; border-bottom:1px solid #eef2f6;">Sent through</td>
            <td style="padding:11px 16px; font-size:14px; font-weight:600; color:#0f172a; border-bottom:1px solid #eef2f6;">{{ $sentThrough }}</td>
        </tr>
        <tr>
            <td style="padding:11px 16px; font-size:13px; color:#64748b;">Sent at</td>
            <td style="padding:11px 16px; font-size:14px; font-weight:600; color:#0f172a;">{{ $sentAt }}</td>
        </tr>
    </table>
</x-mail.layout>
