<?php

namespace App\Http\Controllers\Admin;

use App\Enums\DemoRequestStatus;
use App\Enums\RoomCount;
use App\Http\Controllers\Controller;
use App\Http\Resources\Admin\DemoRequestResource;
use App\Models\DemoRequest;
use App\Models\MailSetting;
use Carbon\CarbonImmutable;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;
use Inertia\Inertia;
use Inertia\Response;

/**
 * The admin panel's overview: how many demo requests came in and how they
 * are moving, the next demos booked, the newest requests, and whether
 * email alerts are set up.
 */
class DashboardController extends Controller
{
    /**
     * How many days the requests chart and the period figures cover.
     */
    private const PERIOD_DAYS = 30;

    /**
     * Show the overview.
     */
    public function __invoke(): Response
    {
        $timezone = config('estatecamp.timezone');
        $today = CarbonImmutable::now($timezone)->startOfDay();
        $periodStart = $today->subDays(self::PERIOD_DAYS - 1);
        $previousStart = $periodStart->subDays(self::PERIOD_DAYS);

        $statusCounts = DemoRequest::query()->selectRaw('status, count(*) as total')->groupBy('status')->pluck('total', 'status');
        $won = (int) ($statusCounts[DemoRequestStatus::Won->value] ?? 0);
        $lost = (int) ($statusCounts[DemoRequestStatus::Lost->value] ?? 0);

        $received = DemoRequest::query()->where('created_at', '>=', $previousStart->utc())->pluck('created_at');
        $inPeriod = $received->filter(fn ($at) => $at->gte($periodStart));

        $upcoming = DemoRequest::query()
            ->where('status', DemoRequestStatus::Scheduled)
            ->where('scheduled_at', '>=', now())
            ->orderBy('scheduled_at');

        $settings = MailSetting::current();

        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'total' => (int) $statusCounts->sum(),
                'new' => (int) ($statusCounts[DemoRequestStatus::New->value] ?? 0),
                'unread' => DemoRequest::query()->whereNull('read_at')->count(),
                'period' => $inPeriod->count(),
                'previousPeriod' => $received->count() - $inPeriod->count(),
                'upcomingDemos' => (clone $upcoming)->count(),
                'won' => $won,
                'closed' => $won + $lost,
            ],
            'periodDays' => self::PERIOD_DAYS,
            'daily' => $this->dailyCounts($inPeriod, $periodStart, $timezone),
            'pipeline' => collect(DemoRequestStatus::cases())->map(fn (DemoRequestStatus $status) => [
                'value' => $status->value,
                'label' => $status->label(),
                'count' => (int) ($statusCounts[$status->value] ?? 0),
            ]),
            'sizes' => $this->sizeCounts(),
            'recent' => DemoRequestResource::collection(DemoRequest::query()->latest()->latest('id')->limit(6)->get())->resolve(),
            'upcoming' => DemoRequestResource::collection($upcoming->limit(4)->get())->resolve(),
            'setup' => [
                'recipients' => count(DemoRequest::notificationRecipients()),
                'smtpActive' => $settings->isActive(),
                'defaultMailer' => config('mail.default'),
            ],
        ]);
    }

    /**
     * How many requests came in on each day of the period, in the team's timezone.
     *
     * @param  Collection<int, Carbon>  $received
     * @return list<array{date: string, label: string, count: int}>
     */
    private function dailyCounts(Collection $received, CarbonImmutable $periodStart, string $timezone): array
    {
        $perDay = $received->countBy(fn ($at) => $at->copy()->timezone($timezone)->toDateString());

        return collect(range(0, self::PERIOD_DAYS - 1))
            ->map(function (int $offset) use ($periodStart, $perDay): array {
                $day = $periodStart->addDays($offset);

                return [
                    'date' => $day->toDateString(),
                    'label' => $day->format('D j M'),
                    'count' => (int) ($perDay[$day->toDateString()] ?? 0),
                ];
            })
            ->all();
    }

    /**
     * How many requests came from companies of each size, smallest first.
     *
     * @return list<array{value: string, label: string, count: int}>
     */
    private function sizeCounts(): array
    {
        $counts = DemoRequest::query()->selectRaw('rooms, count(*) as total')->groupBy('rooms')->pluck('total', 'rooms');

        return array_map(fn (RoomCount $rooms): array => [
            'value' => $rooms->value,
            'label' => $rooms->label(),
            'count' => (int) ($counts[$rooms->value] ?? 0),
        ], RoomCount::cases());
    }
}
