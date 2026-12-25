<?php

use App\Http\Middleware\SecurityHeaders;
use App\Http\Middleware\UseCanonicalHost;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        apiPrefix: 'api/v1',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        // Di hosting, HTTPS berakhir di proxy; tanpa ini alamat yang dibuat aplikasi memakai http.
        // Alamat pengunjung (X-Forwarded-For) sengaja tidak dipercaya: server sudah mengisinya
        // di REMOTE_ADDR, sedangkan header itu bisa dikarang pengunjung untuk mengakali batas
        // percobaan login dan formulir kontak.
        $middleware->trustProxies(
            at: '*',
            headers: Request::HEADER_X_FORWARDED_HOST
                | Request::HEADER_X_FORWARDED_PORT
                | Request::HEADER_X_FORWARDED_PROTO,
        );
        // Paling awal: semua alamat yang dibuat sesudahnya memakai domain web publik.
        $middleware->prepend(UseCanonicalHost::class);
        $middleware->append(SecurityHeaders::class);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*') || $request->expectsJson(),
        );
    })->create();
