<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\DemoRequest;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\StreamedResponse;

/**
 * The demo requests as a CSV file for a spreadsheet or a CRM, with the same
 * filters as the list.
 */
class DemoRequestExportController extends Controller
{
    /**
     * Download the requests that match the list's filters.
     */
    public function __invoke(Request $request): StreamedResponse
    {
        $query = DemoRequestController::filtered(DemoRequestController::filters($request));
        $timezone = config('estatecamp.timezone');
        $fileName = 'estatecamp-demo-requests-'.now($timezone)->format('Y-m-d').'.csv';

        return response()->streamDownload(function () use ($query, $timezone): void {
            $output = fopen('php://output', 'w');

            fwrite($output, "\u{FEFF}");
            fputcsv($output, ['ID', 'Received', 'Name', 'Company', 'Email', 'Phone', 'Rooms', 'Status', 'Demo scheduled', 'First contacted', 'Message'], escape: '');

            $query->lazyByIdDesc(200)->each(function (DemoRequest $demoRequest) use ($output, $timezone): void {
                fputcsv($output, array_map(self::safeCell(...), [
                    $demoRequest->id,
                    $demoRequest->created_at->timezone($timezone)->format('Y-m-d H:i'),
                    $demoRequest->name,
                    $demoRequest->company,
                    $demoRequest->email,
                    $demoRequest->phone,
                    $demoRequest->rooms->label(),
                    $demoRequest->status->label(),
                    $demoRequest->scheduled_at?->timezone($timezone)->format('Y-m-d H:i'),
                    $demoRequest->contacted_at?->timezone($timezone)->format('Y-m-d H:i'),
                    $demoRequest->message,
                ]), escape: '');
            });

            fclose($output);
        }, $fileName, ['Content-Type' => 'text/csv; charset=UTF-8']);
    }

    /**
     * A cell a spreadsheet won't run as a formula: text that starts like
     * one is prefixed with an apostrophe, while phone numbers stay as typed.
     */
    private static function safeCell(mixed $value): string
    {
        $value = (string) $value;

        if (preg_match('/^[=+\-@\t\r]/', $value) === 1 && preg_match('/^[0-9+()\-\s]+$/', $value) !== 1) {
            return "'".$value;
        }

        return $value;
    }
}
