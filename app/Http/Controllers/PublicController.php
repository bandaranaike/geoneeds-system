<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\Service;
use App\Models\Project;
use Inertia\Inertia;
use Inertia\Response;

class PublicController extends Controller
{
    /**
     * Display the landing page.
     */
    public function index(): Response
    {
        return Inertia::render('Home', [
            'services' => Service::all(),
            'projects' => Project::latest()->limit(10)->get(),
        ]);
    }

    /**
     * Display a specific service page.
     */
    public function showService(string $slug): Response
    {
        $service = Service::where('slug', $slug)->firstOrFail();

        return Inertia::render('Service/Show', [
            'service' => $service,
        ]);
    }
}
