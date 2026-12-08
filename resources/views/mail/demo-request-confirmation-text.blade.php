Thank you, {{ $firstName }}. Your demo request is in.

We will contact you at {{ $demoRequest->email }} or {{ $demoRequest->phone }} to arrange your demo.

What happens next
1. We get in touch: someone from our team contacts you to find a time that suits you.
2. We show you EstateCamp: rooms, contracts, cheques, quotations and payments, on a company like yours.
3. We answer your questions: on pricing, setting up your team and moving your records in.

What you told us
Company: {{ $demoRequest->company }}
Size:    {{ $demoRequest->rooms->label() }}
@if (filled($demoRequest->message))
Message: {{ $demoRequest->message }}
@endif

Anything to add? Just reply to this email.

The EstateCamp team
{{ url('/') }}
