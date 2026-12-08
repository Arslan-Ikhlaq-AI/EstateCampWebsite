<?php

namespace App\Http\Controllers\Admin;

use App\Enums\DemoRequestActivityType;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreDemoRequestNoteRequest;
use App\Models\DemoRequest;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;

/**
 * Notes the team leaves on a demo request's timeline: what was said on a
 * call, what to follow up, who is handling it.
 */
class DemoRequestNoteController extends Controller
{
    /**
     * Add a note to the request's timeline.
     */
    public function store(StoreDemoRequestNoteRequest $request, DemoRequest $demoRequest): RedirectResponse
    {
        $demoRequest->recordActivity(DemoRequestActivityType::Note, $request->user(), $request->validated('body'));

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Note added.']);

        return back();
    }
}
