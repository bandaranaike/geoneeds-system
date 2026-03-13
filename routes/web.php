<?php

use App\Http\Controllers\PublicController;
use App\Http\Controllers\InquiryController;
use Illuminate\Support\Facades\Route;

Route::get('/', [PublicController::class, 'index'])->name('home');
Route::get('/services/{slug}', [PublicController::class, 'showService'])->name('services.show');
Route::post('/inquiry', [InquiryController::class, 'store'])->name('inquiry.store');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
