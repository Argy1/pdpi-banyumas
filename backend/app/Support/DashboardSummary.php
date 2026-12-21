<?php

namespace App\Support;

use App\Enums\MessageStatus;
use App\Filament\Pages\ManageSiteSettings;
use App\Filament\Resources\ContactMessages\ContactMessageResource;
use App\Filament\Resources\Documents\DocumentResource;
use App\Filament\Resources\Events\EventResource;
use App\Filament\Resources\Galleries\GalleryResource;
use App\Filament\Resources\ManagementPeriods\ManagementPeriodResource;
use App\Filament\Resources\News\NewsResource;
use App\Filament\Resources\Programs\ProgramResource;
use App\Filament\Resources\YoungMembers\YoungMemberResource;
use App\Models\ContactMessage;
use App\Models\Document;
use App\Models\Event;
use App\Models\Gallery;
use App\Models\ManagementPeriod;
use App\Models\News;
use App\Models\Program;
use App\Models\SiteSetting;
use App\Models\YoungMember;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;

/** Seluruh angka dan daftar yang ditampilkan dasbor, dihitung dari data nyata. */
class DashboardSummary
{
    private SiteSetting $settings;

    private ?ManagementPeriod $period;

    public function __construct()
    {
        $this->settings = SiteSetting::current();
        $this->period = ManagementPeriod::query()->active()->with('members')->first();
    }

    public function siteName(): string
    {
        return $this->settings->name;
    }

    public static function greeting(Carbon $now): string
    {
        return match (true) {
            $now->hour < 11 => 'Selamat pagi',
            $now->hour < 15 => 'Selamat siang',
            $now->hour < 18 => 'Selamat sore',
            default => 'Selamat malam',
        };
    }

    /** Satu kalimat tentang hal yang paling perlu diketahui hari ini. */
    public function headline(): string
    {
        $parts = [];

        if ($unread = $this->unreadCount()) {
            $parts[] = "{$unread} pesan belum dibaca";
        }

        if ($soon = Event::query()->published()->upcoming()->where('starts_at', '<=', now()->addWeeks(2))->count()) {
            $parts[] = "{$soon} agenda dalam dua minggu";
        }

        if ($drafts = News::query()->whereNull('published_at')->count()) {
            $parts[] = "{$drafts} draf berita menunggu";
        }

        if ($parts) {
            return 'Ada '.collect($parts)->join(', ', ' dan ').'.';
        }

        $missing = count($this->missing());

        return $missing
            ? "Tidak ada pekerjaan mendesak. {$missing} isian web masih perlu dilengkapi."
            : 'Semua isian lengkap dan tidak ada pekerjaan mendesak.';
    }

    /** @return list<array{label: string, value: int, url: string}> */
    public function figures(): array
    {
        return [
            ['label' => 'Pesan belum dibaca', 'value' => $this->unreadCount(), 'url' => ContactMessageResource::getUrl()],
            ['label' => 'Berita terbit', 'value' => News::query()->published()->count(), 'url' => NewsResource::getUrl()],
            ['label' => 'Agenda mendatang', 'value' => Event::query()->published()->upcoming()->count(), 'url' => EventResource::getUrl()],
            ['label' => 'Pengurus aktif', 'value' => $this->period?->uniqueMemberCount() ?? 0, 'url' => ManagementPeriodResource::getUrl()],
        ];
    }

    /**
     * Isian yang dibutuhkan web publik.
     *
     * @return list<array{label: string, done: bool, url: string}>
     */
    public function checklist(): array
    {
        $s = $this->settings;
        $setting = fn (string $tab): string => ManageSiteSettings::getUrl(['tab' => $tab]);
        $item = fn (string $label, bool $done, string $url): array => compact('label', 'done', 'url');

        return [
            $item('Isi slider beranda', $this->hasSlide(), EventResource::getUrl()),
            $item('Susunan pengurus aktif', (bool) $this->period?->members->isNotEmpty(), ManagementPeriodResource::getUrl()),
            $item('Alamat sekretariat', filled($s->address), $setting('kontak')),
            $item('Email sekretariat', filled($s->email), $setting('kontak')),
            $item('Telepon atau WhatsApp', filled($s->phone) || filled($s->whatsapp), $setting('kontak')),
            $item('Jam layanan', filled($s->service_hours), $setting('kontak')),
            $item('Tautan Google Maps', filled($s->maps_url), $setting('kontak')),
            $item('Wilayah cakupan', filled($s->coverage_area), $setting('identitas')),
            $item('Tahun cabang berdiri', filled($s->founded_year), $setting('identitas')),
            $item('Tautan keanggotaan', filled($s->membership_url), $setting('tautan')),
            $item('Nama dan foto ketua', filled($s->chairman_name) && filled($s->chairman_photo_path), $setting('ketua')),
            $item('Sambutan ketua', filled($s->chairman_greeting), $setting('ketua')),
            $item('Sejarah cabang', filled($s->history), $setting('profil')),
            $item('Berita pertama terbit', News::query()->published()->exists(), NewsResource::getUrl()),
            $item('Foto galeri', Gallery::query()->published()->exists(), GalleryResource::getUrl()),
        ];
    }

    /** @return list<array{label: string, done: bool, url: string}> */
    public function missing(): array
    {
        return array_values(array_filter($this->checklist(), fn (array $item): bool => ! $item['done']));
    }

    public function completeness(): int
    {
        $items = $this->checklist();

        return (int) floor((count($items) - count($this->missing())) / count($items) * 100);
    }

    public function periodLabel(): ?string
    {
        return $this->period?->label;
    }

    /**
     * Jumlah jabatan per bidang pada masa bakti aktif, sesuai urutan SK.
     *
     * @return Collection<string, int>
     */
    public function membersByDivision(): Collection
    {
        return $this->period?->members->countBy('division') ?? collect();
    }

    /** @return Collection<int, Event> */
    public function upcomingEvents(): Collection
    {
        return Event::query()->upcoming()->orderBy('starts_at')->limit(4)->get();
    }

    /** @return Collection<int, ContactMessage> */
    public function latestMessages(): Collection
    {
        return ContactMessage::query()->latest()->latest('id')->limit(5)->get();
    }

    /**
     * @return list<array{name: string, icon: string, shown: int, hidden: int, hiddenLabel: string, url: string, addUrl: string}>
     */
    public function contentRows(): array
    {
        $row = fn (string $name, string $icon, int $shown, int $total, string $hiddenLabel, string $url, string $addUrl): array => [
            'name' => $name, 'icon' => $icon, 'shown' => $shown, 'hidden' => $total - $shown,
            'hiddenLabel' => $hiddenLabel, 'url' => $url, 'addUrl' => $addUrl,
        ];
        // Menu berjendela isian membuka formulir tambah lewat parameter ini.
        $modal = fn (string $resource): string => $resource::getUrl('index', ['action' => 'create']);

        return [
            $row('Berita', 'heroicon-o-newspaper', News::query()->published()->count(), News::query()->count(), 'draf atau terjadwal', NewsResource::getUrl(), NewsResource::getUrl('create')),
            $row('Agenda', 'heroicon-o-calendar-days', Event::query()->published()->count(), Event::query()->count(), 'disembunyikan', EventResource::getUrl(), EventResource::getUrl('create')),
            $row('Dokumen', 'heroicon-o-document-text', Document::query()->published()->count(), Document::query()->count(), 'privat', DocumentResource::getUrl(), $modal(DocumentResource::class)),
            $row('Galeri', 'heroicon-o-photo', Gallery::query()->published()->count(), Gallery::query()->count(), 'disembunyikan', GalleryResource::getUrl(), $modal(GalleryResource::class)),
            $row('Anggota Muda', 'heroicon-o-academic-cap', YoungMember::query()->published()->count(), YoungMember::query()->count(), 'disembunyikan', YoungMemberResource::getUrl(), $modal(YoungMemberResource::class)),
            $row('Program', 'heroicon-o-clipboard-document-list', Program::query()->published()->count(), Program::query()->count(), 'disembunyikan', ProgramResource::getUrl(), $modal(ProgramResource::class)),
        ];
    }

    /** Ada agenda mendatang atau berita yang sedang tampil di slider. */
    private function hasSlide(): bool
    {
        return Event::query()->published()->upcoming()->where('show_in_slider', true)->whereNotNull('poster_path')->exists()
            || News::query()->published()->where('show_in_slider', true)->whereNotNull('cover_path')->exists();
    }

    private function unreadCount(): int
    {
        return ContactMessage::query()->where('status', MessageStatus::Unread)->count();
    }
}
