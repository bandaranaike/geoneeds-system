<?php

use App\Http\Controllers\PublicController;
use App\Http\Controllers\InquiryController;
use App\Http\Controllers\Admin\ReportController;
use Illuminate\Support\Facades\Route;

Route::get('/', [PublicController::class, 'index'])->name('home');
Route::get('/services/{slug}', [PublicController::class, 'showService'])->name('services.show');
Route::post('/inquiry', [InquiryController::class, 'store'])->name('inquiry.store');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    // Admin Routes
    Route::middleware(['can:admin'])->prefix('admin')->name('admin.')->group(function () {
        Route::get('/reports', [ReportController::class, 'index'])->name('reports.index');
        Route::get('/reports/create', [ReportController::class, 'create'])->name('reports.create');
        Route::post('/reports', [ReportController::class, 'store'])->name('reports.store');
        Route::post('/reports/preview', [ReportController::class, 'preview'])->name('reports.preview');
        Route::get('/reports/{report}/download', [ReportController::class, 'download'])->name('reports.download');
    });
});

require __DIR__.'/settings.php';
