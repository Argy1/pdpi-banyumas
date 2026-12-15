<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // Batas umum di belakang tiap batas per pengunjung, karena alamat pengunjung
        // dari header bisa dipalsukan bila server dipanggil langsung.
        RateLimiter::for('publik', fn (Request $request): array => [
            Limit::perMinute(240)->by('publik:'.self::visitor($request)),
            Limit::perMinute(3000)->by('publik:semua'),
        ]);
        RateLimiter::for('kontak', fn (Request $request): array => [
            Limit::perMinute(5)->by('kontak:'.self::visitor($request)),
            Limit::perMinute(30)->by('kontak:semua'),
        ]);
    }

    /** Lewat Vercel, semua permintaan datang dari alamat Vercel; alamat asli ada di headernya. */
    private static function visitor(Request $request): string
    {
        $forwarded = trim(explode(',', (string) $request->header('x-vercel-forwarded-for'))[0]);

        return filter_var($forwarded, FILTER_VALIDATE_IP) ?: (string) $request->ip();
    }
}
