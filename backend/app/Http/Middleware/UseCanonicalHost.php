<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\URL;
use Symfony\Component\HttpFoundation\Response;

/**
 * Menjadikan alamat web publik (WEB_URL) satu-satunya alamat yang dikenal aplikasi.
 *
 * Panel admin dibuka lewat domain web publik, yang meneruskan permintaannya ke server ini.
 * Proxy hosting mengganti header host dengan alamat servernya sendiri, sehingga tanpa ini
 * Laravel membuat tautan, aset, alamat Livewire, dan tanda tangan unggahan dengan domain
 * server, bukan domain yang dilihat pengunjung. Cookie sesi dan pemeriksaan asal permintaan
 * lalu tidak cocok. Bila WEB_URL kosong (pengembangan lokal, satu domain), tidak ada yang berubah.
 */
class UseCanonicalHost
{
    public function handle(Request $request, Closure $next): Response
    {
        $url = (string) config('web.public_url');
        $parts = $url === '' ? false : parse_url($url);

        if (is_array($parts) && isset($parts['host'])) {
            $host = $parts['host'].(isset($parts['port']) ? ':'.$parts['port'] : '');
            $scheme = $parts['scheme'] ?? 'https';

            // Header proxy ikut diganti, karena yang dipercaya lebih dulu adalah X-Forwarded-*.
            foreach (['Host', 'X-Forwarded-Host'] as $header) {
                $request->headers->set($header, $host);
            }
            $request->headers->set('X-Forwarded-Proto', $scheme);
            $request->headers->set('X-Forwarded-Port', (string) ($parts['port'] ?? ($scheme === 'https' ? 443 : 80)));
            $request->server->set('HTTP_HOST', $host);

            // Mengosongkan alamat dasar yang sempat tersimpan sebelum permintaan masuk.
            URL::forceRootUrl("{$scheme}://{$host}");
            URL::forceScheme($scheme);
        }

        return $next($request);
    }
}
