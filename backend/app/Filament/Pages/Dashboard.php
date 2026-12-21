<?php

namespace App\Filament\Pages;

use App\Filament\Resources\Documents\DocumentResource;
use App\Filament\Resources\Events\EventResource;
use App\Filament\Resources\News\NewsResource;
use App\Support\DashboardSummary;
use Filament\Pages\Dashboard as BaseDashboard;
use Illuminate\Contracts\Support\Htmlable;

class Dashboard extends BaseDashboard
{
    protected string $view = 'filament.pages.dashboard';

    /** Judul bawaan disembunyikan; salam di bagian atas halaman menjadi judulnya. */
    public function getHeading(): string|Htmlable
    {
        return '';
    }

    /** @return array<string, mixed> */
    protected function getViewData(): array
    {
        $now = now();

        return [
            'summary' => new DashboardSummary,
            'greeting' => DashboardSummary::greeting($now),
            'userName' => filament()->auth()->user()->name,
            'today' => $now->translatedFormat('l, j F Y'),
            'actions' => [
                ['label' => 'Tulis berita', 'icon' => 'heroicon-o-pencil-square', 'url' => NewsResource::getUrl('create')],
                ['label' => 'Tambah agenda', 'icon' => 'heroicon-o-calendar-days', 'url' => EventResource::getUrl('create')],
                ['label' => 'Unggah dokumen', 'icon' => 'heroicon-o-arrow-up-tray', 'url' => DocumentResource::getUrl('index', ['action' => 'create'])],
                ['label' => 'Pengaturan cabang', 'icon' => 'heroicon-o-cog-6-tooth', 'url' => ManageSiteSettings::getUrl()],
            ],
        ];
    }
}
