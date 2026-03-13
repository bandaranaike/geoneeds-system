<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests\InquiryRequest;
use App\Models\Inquiry;
use Illuminate\Http\RedirectResponse;

class InquiryController extends Controller
{
    /**
     * Store a newly created inquiry in storage.
     */
    public function store(InquiryRequest $request): RedirectResponse
    {
        Inquiry::create($request->validated());

        return back()->with('success', 'Your inquiry has been sent successfully. We will contact you soon.');
    }
}
