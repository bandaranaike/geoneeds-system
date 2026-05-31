<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Report;
use App\Models\User;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Storage;

class ReportController extends Controller
{
    /**
     * Display a listing of reports.
     */
    public function index()
    {
        return inertia('Admin/Reports/Index', [
            'reports' => Report::with(['user', 'project'])->latest()->get(),
        ]);
    }

    /**
     * Show form to create a report.
     */
    public function create()
    {
        return inertia('Admin/Reports/Create', [
            'clients' => User::where('role', 'client')->get(),
            'templates' => [
                ['id' => 'water_quality', 'name' => 'Water Quality Analysis'],
                ['id' => 'ves_survey', 'name' => 'Resistivity Survey (VES)'],
                ['id' => 'soil_test', 'name' => 'Soil Investigation / SPT'],
            ]
        ]);
    }

    /**
     * Store and Generate PDF.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
            'title' => 'required|string|max:255',
            'type' => 'required|string',
            'data' => 'required|array',
        ]);

        $report = Report::create($validated);

        // Generate PDF
        $pdf = Pdf::loadView("reports.{$validated['type']}", $validated['data']);
        
        $fileName = "reports/report_{$report->id}.pdf";
        Storage::disk('private')->put($fileName, $pdf->output());

        $report->update(['file_path' => $fileName]);

        return redirect()->route('admin.reports.index')->with('success', 'Report generated successfully.');
    }

    /**
     * Preview PDF without saving.
     */
    public function preview(Request $request)
    {
        $type = $request->input('type');
        $data = $request->input('data');

        if (!view()->exists("reports.{$type}")) {
            return response()->json(['error' => 'Template not found'], 404);
        }

        $pdf = Pdf::loadView("reports.{$type}", $data);
        return $pdf->stream("preview_{$type}.pdf");
    }

    /**
     * Download the report.
     */
    public function download(Report $report)
    {
        if (!Storage::disk('private')->exists($report->file_path)) {
            abort(404);
        }

        return Storage::disk('private')->download($report->file_path, "{$report->title}.pdf");
    }
}
