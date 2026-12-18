<?php

namespace App\Providers\Filament;

use App\Support\BrandColors;
use Filament\Http\Middleware\Authenticate;
use Filament\Http\Middleware\AuthenticateSession;
use Filament\Http\Middleware\DisableBladeIconComponents;
use Filament\Http\Middleware\DispatchServingFilamentEvent;
use Filament\Panel;
use Filament\PanelProvider;
use Filament\View\PanelsRenderHook;
use Illuminate\Cookie\Middleware\AddQueuedCookiesToResponse;
use Illuminate\Cookie\Middleware\EncryptCookies;
use Illuminate\Foundation\Http\Middleware\PreventRequestForgery;
use Illuminate\Routing\Middleware\SubstituteBindings;
use Illuminate\Session\Middleware\StartSession;
use Illuminate\Support\HtmlString;
use Illuminate\View\Middleware\ShareErrorsFromSession;

class AdminPanelProvider extends PanelProvider
{
    public function panel(Panel $panel): Panel
    {
        return $panel
            ->default()
            ->id('admin')
            ->path('admin')
            // Hanya halaman masuk: tanpa pendaftaran dan tanpa reset password lewat web.
            ->login()
            ->brandName('PDPI Banyumas')
            ->brandLogo(fn () => view('filament.brand'))
            ->brandLogoHeight('2.75rem')
            // Closure: alamatnya baru dibuat saat halaman ditampilkan, sesudah domain web publik dikenali.
            ->favicon(fn (): string => asset('favicon.ico'))
            // Warna mengikuti web publik; lihat App\Support\BrandColors.
            ->colors([
                'primary' => BrandColors::primary(),
                'gray' => BrandColors::gray(),
            ])
            ->font('Schibsted Grotesk')
            // CSS biasa di public/, tanpa proses build. Penanda waktu mencegah cache lama.
            ->renderHook(PanelsRenderHook::HEAD_END, fn (): HtmlString => new HtmlString(sprintf(
                '<link rel="preconnect" href="https://fonts.bunny.net"><link rel="stylesheet" href="https://fonts.bunny.net/css?family=bricolage-grotesque:800&display=swap"><link rel="stylesheet" href="%s">',
                e(asset('css/pdpi-panel.css').'?v='.filemtime(public_path('css/pdpi-panel.css'))),
            )))
            ->navigationGroups(['Konten', 'Organisasi', 'Beranda'])
            ->databaseTransactions()
            ->unsavedChangesAlerts()
            ->discoverResources(in: app_path('Filament/Resources'), for: 'App\Filament\Resources')
            // Dasbor ada di app/Filament/Pages/Dashboard.php.
            ->discoverPages(in: app_path('Filament/Pages'), for: 'App\Filament\Pages')
            ->middleware([
                EncryptCookies::class,
                AddQueuedCookiesToResponse::class,
                StartSession::class,
                AuthenticateSession::class,
                ShareErrorsFromSession::class,
                PreventRequestForgery::class,
                SubstituteBindings::class,
                DisableBladeIconComponents::class,
                DispatchServingFilamentEvent::class,
            ])
            ->authMiddleware([
                Authenticate::class,
            ]);
    }
}
