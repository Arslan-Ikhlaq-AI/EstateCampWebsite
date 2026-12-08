<?php

namespace Database\Seeders;

use App\Enums\DemoRequestActivityType;
use App\Enums\DemoRequestStatus;
use App\Enums\RoomCount;
use App\Models\DemoRequest;
use App\Models\User;
use Illuminate\Database\Seeder;

/**
 * Demo requests spread over the last six weeks, at every stage of the
 * pipeline, to see the admin panel with data in it while developing.
 */
class DemoRequestSeeder extends Seeder
{
    /**
     * Companies that might book a demo: who, how big, and where they stand.
     *
     * @var list<array{0: string, 1: string, 2: RoomCount, 3: DemoRequestStatus, 4: int, 5: string|null}>
     */
    private const REQUESTS = [
        ['Omar Haddad', 'Gulf Builders Contracting', RoomCount::From51To200, DemoRequestStatus::New, 0, 'We run two camps in Jebel Ali and collect most rent by cheque.'],
        ['Priya Nair', 'Al Quoz Staff Residences', RoomCount::From201To500, DemoRequestStatus::New, 1, 'Interested in Scout AI and the cheque tracking.'],
        ['Fatima Al Mansoori', 'Desert Rose Facilities', RoomCount::UpTo50, DemoRequestStatus::Contacted, 2, null],
        ['Rashid Khan', 'Horizon FM Services', RoomCount::Over500, DemoRequestStatus::Scheduled, 3, 'Five labour camps across Dubai and Sharjah. Need contracts and quotations.'],
        ['Elena Petrova', 'Marina Workforce Housing', RoomCount::From51To200, DemoRequestStatus::Scheduled, 5, 'Can you show how payments are matched to rooms?'],
        ['Ahmed Saeed', 'Sharjah Labour Village', RoomCount::From201To500, DemoRequestStatus::Won, 9, 'We want to move off spreadsheets before Q1.'],
        ['Daniel Mensah', 'Emirates Camp Solutions', RoomCount::UpTo50, DemoRequestStatus::Lost, 12, null],
        ['Sara Al Hashimi', 'Jebel Ali Staff Residence', RoomCount::From51To200, DemoRequestStatus::Contacted, 14, 'Looking for a tool our site managers can use on mobile.'],
        ['Vikram Rao', 'Techno Park Accommodation', RoomCount::From201To500, DemoRequestStatus::Won, 18, null],
        ['Layla Ibrahim', 'Abu Dhabi Worker City', RoomCount::Over500, DemoRequestStatus::Contacted, 21, 'Please include reporting for our finance team.'],
        ['John Carter', 'Northern Emirates Housing', RoomCount::UpTo50, DemoRequestStatus::Lost, 26, null],
        ['Mariam Yousef', 'Al Khail Gate Residences', RoomCount::From51To200, DemoRequestStatus::New, 29, 'How long does setting up take?'],
        ['Karim Nassar', 'Ras Al Khaimah Labour Camp', RoomCount::From201To500, DemoRequestStatus::Won, 34, null],
        ['Anita Gomes', 'Dubai Investments Park Camps', RoomCount::From51To200, DemoRequestStatus::Contacted, 40, null],
    ];

    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $admin = User::query()->first();

        foreach (self::REQUESTS as $index => [$name, $company, $rooms, $status, $daysAgo, $message]) {
            $receivedAt = now()->subDays($daysAgo)->setTime(9 + ($index % 8), ($index * 13) % 60);
            $slug = str($company)->slug('.')->limit(24, '');

            $demoRequest = DemoRequest::factory()->create([
                'name' => $name,
                'email' => str($name)->before(' ')->lower().'@'.$slug.'.ae',
                'company' => $company,
                'rooms' => $rooms,
                'message' => $message,
                'status' => $status,
                'read_at' => $status === DemoRequestStatus::New ? null : $receivedAt->copy()->addHour(),
                'contacted_at' => $status === DemoRequestStatus::New ? null : $receivedAt->copy()->addHours(3),
                'scheduled_at' => $status === DemoRequestStatus::Scheduled ? now()->addDays(1 + $index % 4)->setTime(11, 0) : null,
                'created_at' => $receivedAt,
                'updated_at' => $receivedAt,
            ]);

            $this->timeline($demoRequest, $admin);
        }
    }

    /**
     * Give a request the timeline it would have had: received, alerted, and
     * moved along by the team.
     */
    private function timeline(DemoRequest $demoRequest, ?User $admin): void
    {
        $receivedAt = $demoRequest->created_at;

        $demoRequest->activities()->createMany([
            ['type' => DemoRequestActivityType::Received, 'created_at' => $receivedAt],
            ['type' => DemoRequestActivityType::EmailSent, 'properties' => ['audience' => 'team', 'recipients' => ['sales@estatecamp.test', 'ops@estatecamp.test']], 'created_at' => $receivedAt->copy()->addSeconds(2)],
            ['type' => DemoRequestActivityType::EmailSent, 'properties' => ['audience' => 'requester', 'recipients' => [$demoRequest->email]], 'created_at' => $receivedAt->copy()->addSeconds(3)],
        ]);

        if ($demoRequest->status === DemoRequestStatus::New) {
            return;
        }

        $demoRequest->activities()->createMany([
            ['type' => DemoRequestActivityType::StatusChanged, 'user_id' => $admin?->id, 'properties' => ['from' => 'new', 'to' => 'contacted'], 'created_at' => $receivedAt->copy()->addHours(3)],
            ['type' => DemoRequestActivityType::Note, 'user_id' => $admin?->id, 'body' => 'Called and introduced EstateCamp. They want to see cheques and contracts.', 'created_at' => $receivedAt->copy()->addHours(3)->addMinutes(5)],
        ]);

        if ($demoRequest->status !== DemoRequestStatus::Contacted) {
            $demoRequest->activities()->create([
                'type' => DemoRequestActivityType::StatusChanged,
                'user_id' => $admin?->id,
                'properties' => ['from' => 'contacted', 'to' => $demoRequest->status->value, 'scheduled_at' => $demoRequest->scheduled_at?->toIso8601String()],
                'created_at' => $receivedAt->copy()->addDay(),
            ]);
        }
    }
}
