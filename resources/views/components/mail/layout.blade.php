@props(['preheader' => null, 'footer' => null, 'message' => null])
{{-- The frame of every EstateCamp email: the logo, a white card, and a footer, in tables and inline styles so every mail client draws it the same. --}}
{{-- The logo travels inside the email, so it shows even where a mail client holds back images from the web (Outlook, or Gmail's Spam folder). --}}
@php
    $logoSource = $message
        ? $message->embed(public_path('images/brand/estatecamp-mark-email.png'))
        : asset('images/brand/estatecamp-mark-email.png');
@endphp
<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="x-apple-disable-message-reformatting">
    <meta name="color-scheme" content="light">
    <meta name="supported-color-schemes" content="light">
    <title>{{ config('app.name') }}</title>
</head>
<body style="margin:0; padding:0; background-color:#eef4fb; -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%;">
    @if ($preheader)
        <div style="display:none; max-height:0; overflow:hidden; opacity:0; mso-hide:all;">{{ $preheader }}&#8203;&nbsp;&#8203;&nbsp;&#8203;&nbsp;&#8203;&nbsp;&#8203;&nbsp;&#8203;&nbsp;</div>
    @endif

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#eef4fb;">
        <tr>
            <td align="center" style="padding:36px 16px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;">
                    <tr>
                        <td style="padding:0 4px 22px;">
                            <a href="{{ url('/') }}" style="text-decoration:none;">
                                <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                                    <tr>
                                        <td style="vertical-align:middle; padding-right:10px;">
                                            <img src="{{ $logoSource }}" width="40" height="40" alt="EstateCamp" style="display:block; border:0;">
                                        </td>
                                        <td style="vertical-align:middle; font-family:'Plus Jakarta Sans', 'Segoe UI', Helvetica, Arial, sans-serif; font-size:24px; font-weight:700; letter-spacing:-0.6px; color:#000851;">
                                            Estate<span style="font-family:'Instrument Serif', Georgia, 'Times New Roman', serif; font-style:italic; font-weight:400; font-size:27px; letter-spacing:0; color:#0b72a8;">Camp</span>
                                        </td>
                                    </tr>
                                </table>
                            </a>
                        </td>
                    </tr>
                    <tr>
                        <td style="background-color:#ffffff; border:1px solid #dbe6f3; border-radius:18px; padding:36px 32px; font-family:'Plus Jakarta Sans', 'Segoe UI', Helvetica, Arial, sans-serif; font-size:15px; line-height:1.6; color:#334155;">
                            {{ $slot }}
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:22px 12px 0; text-align:center; font-family:'Plus Jakarta Sans', 'Segoe UI', Helvetica, Arial, sans-serif; font-size:12px; line-height:1.6; color:#64748b;">
                            {{ $footer ?? '' }}
                            <p style="margin:6px 0 0;">EstateCamp · Property &amp; camp management · <a href="{{ url('/') }}" style="color:#0b72a8; text-decoration:none;">{{ parse_url(url('/'), PHP_URL_HOST) }}</a></p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
