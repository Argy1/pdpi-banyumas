<?php

use App\Http\Controllers\WebController;
use Illuminate\Support\Facades\Route;

// Web publik tidak memakai sesi atau cookie. Panel admin mengatur rutenya sendiri.
Route::withoutMiddleware('web')->group(function (): void {
    // Tidak ada akun untuk pengunjung; satu-satunya halaman masuk ada di panel admin.
    Route::redirect('login', '/admin');
    Route::get('sitemap.xml', [WebController::class, 'sitemap']);
    Route::get('/', [WebController::class, 'page']);
    Route::fallback([WebController::class, 'page']);
});
