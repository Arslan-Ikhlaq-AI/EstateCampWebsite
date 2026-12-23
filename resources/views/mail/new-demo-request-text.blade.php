New demo request: {{ $demoRequest->company }}

{{ $demoRequest->name }} booked a demo on the EstateCamp website.

Name:     {{ $demoRequest->name }}
Company:  {{ $demoRequest->company }}
Email:    {{ $demoRequest->email }}
Phone:    {{ $demoRequest->phone }}
Size:     {{ $demoRequest->rooms->label() }}
Received: {{ $receivedAt }}
@if (filled($demoRequest->message))

What they want to see:
{{ $demoRequest->message }}
@endif

Open it in the admin panel: {{ $adminUrl }}

Reply to this email to answer {{ $demoRequest->name }} directly.
