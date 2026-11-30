<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/** Header pelindung dasar untuk semua jawaban aplikasi: web publik, API, dan panel admin. */
class SecurityHeaders
{
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        $headers = [
            // Browser tidak boleh menebak jenis file di luar yang disebut server.
            'X-Content-Type-Options' => 'nosniff',
            // Halaman tidak bisa dibingkai situs lain untuk menipu klik.
            'X-Frame-Options' => 'SAMEORIGIN',
            'Referrer-Policy' => 'strict-origin-when-cross-origin',
            'Permissions-Policy' => 'camera=(), microphone=(), geolocation=()',
        ];

        // Hanya di server sungguhan yang sudah HTTPS, supaya alamat lokal tidak ikut dipaksa.
        if ($request->isSecure() && app()->isProduction()) {
            $headers['Strict-Transport-Security'] = 'max-age=31536000';
        }

        foreach ($headers as $name => $value) {
            $response->headers->set($name, $value);
        }

        return $response;
    }
}
