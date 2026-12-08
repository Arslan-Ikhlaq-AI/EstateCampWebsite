<?php

namespace App\Http\Controllers;

use App\Enums\DemoRequestActivityType;
use App\Http\Requests\StoreDemoRequestRequest;
use App\Jobs\SendDemoRequestEmails;
use App\Models\DemoRequest;
use Illuminate\Http\RedirectResponse;

/**
 * The "Book a demo" form. Each request is saved for the admin panel, and
 * once the visitor has their answer, emailed to the team (and a copy to
 * the visitor), so a slow or failing mail server never loses a request.
 */
class DemoRequestController extends Controller
{
    /**
     * Save a demo request and email it out.
     */
    public function store(StoreDemoRequestRequest $request): RedirectResponse
    {
        if ($request->isFromBot()) {
            return back();
        }

        $demoRequest = DemoRequest::create($request->safe()->except('website'));
        $demoRequest->recordActivity(DemoRequestActivityType::Received);

        SendDemoRequestEmails::dispatchAfterResponse($demoRequest);

        return back();
    }
}
