<?php

use App\Enums\DemoRequestActivityType;
use App\Enums\DemoRequestStatus;
use App\Enums\RoomCount;
use App\Models\DemoRequest;
use App\Models\DemoRequestActivity;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    $this->withoutVite();
    config(['estatecamp.timezone' => 'Asia/Dubai']);
    $this->admin = User::factory()->create(['name' => 'Sara Al Hashimi']);
});

test('guests can neither see nor change demo requests', function (string $method, string $routeName) {
    $demoRequest = DemoRequest::factory()->create();

    $this->{$method}(route($routeName, ['demoRequest' => $demoRequest]), ['status' => 'won', 'body' => 'Hello'])
        ->assertRedirect(route('admin.login'));

    expect($demoRequest->fresh())
        ->status->toBe(DemoRequestStatus::New)
        ->activities->toBeEmpty();
})->with([
    'the list' => ['get', 'admin.demo-requests.index'],
    'the export' => ['get', 'admin.demo-requests.export'],
    'a request' => ['get', 'admin.demo-requests.show'],
    'moving a request' => ['patch', 'admin.demo-requests.update'],
    'deleting a request' => ['delete', 'admin.demo-requests.destroy'],
    'adding a note' => ['post', 'admin.demo-requests.notes.store'],
    'the mail settings' => ['get', 'admin.settings.mail.edit'],
    'saving the mail settings' => ['put', 'admin.settings.mail.update'],
    'a test email' => ['post', 'admin.settings.mail.test'],
]);

test('the list shows the newest requests first, with how many stand at each status', function () {
    DemoRequest::factory()->create(['name' => 'Oldest', 'created_at' => now()->subDays(3)]);
    DemoRequest::factory()->contacted()->create(['name' => 'Newest', 'created_at' => now()]);
    DemoRequest::factory()->won()->create(['name' => 'Middle', 'created_at' => now()->subDay()]);

    $this->actingAs($this->admin)
        ->get(route('admin.demo-requests.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Admin/DemoRequests/Index')
            ->where('requests.data.0.name', 'Newest')
            ->where('requests.data.1.name', 'Middle')
            ->where('requests.data.2.name', 'Oldest')
            ->where('requests.data.2.is_unread', true)
            ->where('requests.total', 3)
            ->where('counts', ['all' => 3, 'new' => 1, 'contacted' => 1, 'scheduled' => 0, 'won' => 1, 'lost' => 0])
            ->where('filters', ['status' => 'all', 'search' => '', 'rooms' => '']));
});

test('the list is filtered by status, by company size and by a search', function (array $query, array $names) {
    DemoRequest::factory()->create(['name' => 'Omar Haddad', 'company' => 'Gulf Builders', 'rooms' => RoomCount::From51To200]);
    DemoRequest::factory()->contacted()->create(['name' => 'Priya Nair', 'company' => 'Al Quoz Residences', 'email' => 'priya@alquoz.test', 'rooms' => RoomCount::From201To500]);
    DemoRequest::factory()->contacted()->create(['name' => 'Rashid Khan', 'company' => 'Horizon FM', 'phone' => '+971 55 999 0000', 'rooms' => RoomCount::Over500]);

    $this->actingAs($this->admin)
        ->get(route('admin.demo-requests.index', $query))
        ->assertInertia(fn (Assert $page) => $page
            ->where('requests.data', fn ($requests) => collect($requests)->pluck('name')->sort()->values()->all() === $names));
})->with([
    'by status' => [['status' => 'contacted'], ['Priya Nair', 'Rashid Khan']],
    'by company size' => [['rooms' => '5001_to_10000'], ['Priya Nair']],
    'by company' => [['search' => 'gulf'], ['Omar Haddad']],
    'by email' => [['search' => 'priya@'], ['Priya Nair']],
    'by phone' => [['search' => '999'], ['Rashid Khan']],
    'an unknown status shows all' => [['status' => 'archived'], ['Omar Haddad', 'Priya Nair', 'Rashid Khan']],
]);

test('opening a request marks it read and shows its timeline', function () {
    $demoRequest = DemoRequest::factory()->create(['name' => 'Omar Haddad', 'phone' => '+971 50 123 4567']);
    $demoRequest->recordActivity(DemoRequestActivityType::Received);
    $demoRequest->recordActivity(DemoRequestActivityType::Note, $this->admin, 'Called, sending a proposal.');

    $this->actingAs($this->admin)
        ->get(route('admin.demo-requests.show', $demoRequest))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Admin/DemoRequests/Show')
            ->where('demoRequest.name', 'Omar Haddad')
            ->where('demoRequest.is_unread', false)
            ->where('demoRequest.phone_href', 'tel:+971501234567')
            ->where('demoRequest.whatsapp_url', 'https://wa.me/971501234567')
            ->has('activities', 2)
            ->where('activities.0.title', 'Note added')
            ->where('activities.0.body', 'Called, sending a proposal.')
            ->where('activities.0.by', 'Sara Al Hashimi')
            ->where('activities.1.title', 'Request received from the website')
            ->where('timezoneLabel', 'Dubai time'));

    expect($demoRequest->fresh()->isUnread())->toBeFalse();
});

test('a request is moved along the pipeline, and the move lands on its timeline', function () {
    $demoRequest = DemoRequest::factory()->create();

    $this->actingAs($this->admin)
        ->from(route('admin.demo-requests.show', $demoRequest))
        ->patch(route('admin.demo-requests.update', $demoRequest), ['status' => 'contacted'])
        ->assertRedirect(route('admin.demo-requests.show', $demoRequest))
        ->assertInertiaFlash('toast.type', 'success');

    $demoRequest->refresh();
    $activity = $demoRequest->activities()->sole();

    expect($demoRequest->status)->toBe(DemoRequestStatus::Contacted)
        ->and($demoRequest->contacted_at)->not->toBeNull()
        ->and($activity->type)->toBe(DemoRequestActivityType::StatusChanged)
        ->and($activity->properties)->toMatchArray(['from' => 'new', 'to' => 'contacted'])
        ->and($activity->user->is($this->admin))->toBeTrue();
});

test('a demo is booked in the team’s timezone', function () {
    $demoRequest = DemoRequest::factory()->contacted()->create();

    $this->actingAs($this->admin)
        ->patch(route('admin.demo-requests.update', $demoRequest), ['status' => 'scheduled', 'scheduled_at' => '2026-12-10T11:00'])
        ->assertSessionHasNoErrors();

    expect($demoRequest->fresh()->scheduled_at->utc()->toDateTimeString())->toBe('2026-12-10 07:00:00');

    $this->get(route('admin.demo-requests.show', $demoRequest))
        ->assertInertia(fn (Assert $page) => $page
            ->where('demoRequest.scheduled_at.input', '2026-12-10T11:00')
            ->where('activities.0.title', 'Demo scheduled for Thu 10 Dec, 11:00 AM'));
});

test('booking a demo needs its date and time', function () {
    $demoRequest = DemoRequest::factory()->contacted()->create();

    $this->actingAs($this->admin)
        ->patch(route('admin.demo-requests.update', $demoRequest), ['status' => 'scheduled', 'scheduled_at' => ''])
        ->assertSessionHasErrors(['scheduled_at' => 'Choose when the demo is.']);

    expect($demoRequest->fresh()->status)->toBe(DemoRequestStatus::Contacted);
});

test('moving a request back to new starts it over', function () {
    $demoRequest = DemoRequest::factory()->scheduled()->create();

    $this->actingAs($this->admin)->patch(route('admin.demo-requests.update', $demoRequest), ['status' => 'new']);

    expect($demoRequest->fresh())
        ->status->toBe(DemoRequestStatus::New)
        ->scheduled_at->toBeNull()
        ->contacted_at->toBeNull();
});

test('saving the same status changes nothing', function () {
    $demoRequest = DemoRequest::factory()->contacted()->create();

    $this->actingAs($this->admin)->patch(route('admin.demo-requests.update', $demoRequest), ['status' => 'contacted']);

    expect($demoRequest->activities()->count())->toBe(0);
});

test('the team leaves notes on a request', function () {
    $demoRequest = DemoRequest::factory()->create();

    $this->actingAs($this->admin)
        ->post(route('admin.demo-requests.notes.store', $demoRequest), ['body' => 'Wants pricing for 300 rooms.'])
        ->assertSessionHasNoErrors()
        ->assertInertiaFlash('toast.message', 'Note added.');

    expect($demoRequest->activities()->sole())
        ->type->toBe(DemoRequestActivityType::Note)
        ->body->toBe('Wants pricing for 300 rooms.')
        ->user_id->toBe($this->admin->id);

    $this->post(route('admin.demo-requests.notes.store', $demoRequest), ['body' => ''])
        ->assertSessionHasErrors(['body' => 'Write a note first.']);
});

test('a request is deleted with its timeline', function () {
    $demoRequest = DemoRequest::factory()->create();
    DemoRequestActivity::factory()->for($demoRequest)->create();

    $this->actingAs($this->admin)
        ->delete(route('admin.demo-requests.destroy', $demoRequest))
        ->assertRedirect(route('admin.demo-requests.index'));

    expect(DemoRequest::count())->toBe(0)
        ->and(DemoRequestActivity::count())->toBe(0);
});

test('the requests are exported as a CSV with the list’s filters, safe to open in a spreadsheet', function () {
    DemoRequest::factory()->create([
        'name' => '=HYPERLINK("https://evil.test")',
        'company' => 'Gulf Builders',
        'phone' => '+971 50 123 4567',
        'rooms' => RoomCount::From51To200,
        'created_at' => '2026-12-08 06:30:00',
    ]);
    DemoRequest::factory()->won()->create(['company' => 'Won Company']);

    $response = $this->actingAs($this->admin)
        ->get(route('admin.demo-requests.export', ['status' => 'new']))
        ->assertOk()
        ->assertDownload();

    $rows = array_map(str_getcsv(...), explode("\n", trim(ltrim($response->streamedContent(), "\u{FEFF}"))));

    expect($rows)->toHaveCount(2)
        ->and($rows[0])->toBe(['ID', 'Received', 'Name', 'Company', 'Email', 'Phone', 'Rooms', 'Status', 'Demo scheduled', 'First contacted', 'Message'])
        ->and($rows[1][1])->toBe('2026-12-08 10:30')
        ->and($rows[1][2])->toBe('\'=HYPERLINK("https://evil.test")')
        ->and($rows[1][3])->toBe('Gulf Builders')
        ->and($rows[1][5])->toBe('+971 50 123 4567')
        ->and($rows[1][6])->toBe('1001–5000 rooms')
        ->and($rows[1][7])->toBe('New');
});
