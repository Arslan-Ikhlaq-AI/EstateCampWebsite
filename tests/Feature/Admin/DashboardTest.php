<?php

use App\Models\DemoRequest;
use App\Models\MailSetting;
use App\Models\User;
use Carbon\CarbonImmutable;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    $this->withoutVite();
    $this->travelTo(CarbonImmutable::parse('2026-12-08 10:00', 'Asia/Dubai'));
    config(['estatecamp.timezone' => 'Asia/Dubai']);
});

test('the overview counts the requests, this period against the last, and where they stand', function () {
    DemoRequest::factory()->count(2)->create();
    DemoRequest::factory()->read()->create();
    DemoRequest::factory()->scheduled(now()->addDays(2))->create(['company' => 'Horizon FM']);
    DemoRequest::factory()->scheduled(now()->subDay())->create();
    DemoRequest::factory()->won()->create(['created_at' => now()->subDays(40)]);
    DemoRequest::factory()->lost()->create(['created_at' => now()->subDays(45)]);

    $this->actingAs(User::factory()->create())
        ->get(route('admin.dashboard'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Admin/Dashboard')
            ->where('stats', [
                'total' => 7,
                'new' => 3,
                'unread' => 2,
                'period' => 5,
                'previousPeriod' => 2,
                'upcomingDemos' => 1,
                'won' => 1,
                'closed' => 2,
            ])
            ->has('daily', 30)
            ->where('daily.29', ['date' => '2026-12-08', 'label' => 'Tue 8 Dec', 'count' => 5])
            ->where('daily.0.date', '2026-11-09')
            ->where('pipeline.0', ['value' => 'new', 'label' => 'New', 'count' => 3])
            ->where('pipeline.3', ['value' => 'won', 'label' => 'Won', 'count' => 1])
            ->has('recent', 6)
            ->has('upcoming', 1)
            ->where('upcoming.0.company', 'Horizon FM')
            ->where('admin.newRequests', 3));
});

test('the overview says when email alerts are not set up', function () {
    config(['estatecamp.demo_requests.notify' => [], 'mail.default' => 'log']);

    $this->actingAs(User::factory()->create())
        ->get(route('admin.dashboard'))
        ->assertInertia(fn (Assert $page) => $page
            ->where('setup', ['recipients' => 0, 'smtpActive' => false, 'defaultMailer' => 'log']));
});

test('the overview knows when alerts are ready to go out', function () {
    config(['estatecamp.demo_requests.notify' => ['sales@estatecamp.test', 'ops@estatecamp.test']]);
    MailSetting::factory()->create();

    $this->actingAs(User::factory()->create())
        ->get(route('admin.dashboard'))
        ->assertInertia(fn (Assert $page) => $page
            ->where('setup.recipients', 2)
            ->where('setup.smtpActive', true));
});
