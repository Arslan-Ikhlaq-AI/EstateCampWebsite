<?php

namespace App\Http\Controllers\Admin;

use App\Enums\DemoRequestStatus;
use App\Enums\RoomCount;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateDemoRequestRequest;
use App\Http\Resources\Admin\DemoRequestActivityResource;
use App\Http\Resources\Admin\DemoRequestResource;
use App\Models\DemoRequest;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Inertia\Inertia;
use Inertia\Response;

/**
 * The demo requests people send from the website: the list to search and
 * filter, each request with its timeline, and moving it along the pipeline.
 */
class DemoRequestController extends Controller
{
    /**
     * How many requests one page of the list shows.
     */
    private const PER_PAGE = 15;

    /**
     * List the requests, newest first, with how many stand at each status.
     */
    public function index(Request $request): Response
    {
        $filters = self::filters($request);
        $counts = DemoRequest::query()
            ->search($filters['search'])
            ->when($filters['rooms'], fn (Builder $query, string $rooms) => $query->where('rooms', $rooms))
            ->selectRaw('status, count(*) as total')
            ->groupBy('status')
            ->pluck('total', 'status');

        return Inertia::render('Admin/DemoRequests/Index', [
            'requests' => self::filtered($filters)
                ->latest()
                ->latest('id')
                ->paginate(self::PER_PAGE)
                ->withQueryString()
                ->through(fn (DemoRequest $demoRequest) => DemoRequestResource::make($demoRequest)->resolve($request)),
            'counts' => [
                'all' => (int) $counts->sum(),
                ...collect(DemoRequestStatus::cases())->mapWithKeys(fn (DemoRequestStatus $status) => [$status->value => (int) ($counts[$status->value] ?? 0)]),
            ],
            'filters' => [
                'status' => $filters['status'] ?? 'all',
                'search' => $filters['search'] ?? '',
                'rooms' => $filters['rooms'] ?? '',
            ],
            'statuses' => DemoRequestStatus::options(),
            'roomOptions' => RoomCount::options(),
        ]);
    }

    /**
     * Show one request with its timeline, and note that the team has seen it.
     */
    public function show(Request $request, DemoRequest $demoRequest): Response
    {
        $demoRequest->markAsRead();
        $demoRequest->load('activities.user');

        return Inertia::render('Admin/DemoRequests/Show', [
            'demoRequest' => DemoRequestResource::make($demoRequest)->resolve($request),
            'activities' => DemoRequestActivityResource::collection($demoRequest->activities)->resolve($request),
            'statuses' => DemoRequestStatus::options(),
            'timezoneLabel' => config('estatecamp.timezone_label'),
        ]);
    }

    /**
     * Move a request along the pipeline.
     */
    public function update(UpdateDemoRequestRequest $request, DemoRequest $demoRequest): RedirectResponse
    {
        $scheduledAt = $request->validated('scheduled_at');

        $demoRequest->moveTo(
            $request->enum('status', DemoRequestStatus::class),
            $scheduledAt ? Carbon::parse($scheduledAt, config('estatecamp.timezone'))->utc() : null,
            $request->user(),
        );

        Inertia::flash('toast', ['type' => 'success', 'message' => "{$demoRequest->name}’s request is now “{$demoRequest->status->label()}”."]);

        return back();
    }

    /**
     * Delete a request and its timeline.
     */
    public function destroy(DemoRequest $demoRequest): RedirectResponse
    {
        $demoRequest->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => "{$demoRequest->name}’s request was deleted."]);

        return redirect()->route('admin.demo-requests.index');
    }

    /**
     * The list's filters as the query string gives them, anything unknown left out.
     *
     * @return array{status: string|null, search: string|null, rooms: string|null}
     */
    public static function filters(Request $request): array
    {
        return [
            'status' => DemoRequestStatus::tryFrom((string) $request->query('status'))?->value,
            'search' => trim((string) $request->query('search')) ?: null,
            'rooms' => RoomCount::tryFrom((string) $request->query('rooms'))?->value,
        ];
    }

    /**
     * The requests that match the list's filters.
     *
     * @param  array{status: string|null, search: string|null, rooms: string|null}  $filters
     * @return Builder<DemoRequest>
     */
    public static function filtered(array $filters): Builder
    {
        return DemoRequest::query()
            ->search($filters['search'])
            ->when($filters['status'], fn (Builder $query, string $status) => $query->where('status', $status))
            ->when($filters['rooms'], fn (Builder $query, string $rooms) => $query->where('rooms', $rooms));
    }
}
