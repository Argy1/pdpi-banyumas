<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Document;
use App\Models\Event;
use App\Models\Gallery;
use App\Models\ManagementPeriod;
use App\Models\Milestone;
use App\Models\News;
use App\Models\Popup;
use App\Models\Program;
use App\Models\SiteSetting;
use App\Models\YoungMember;
use App\Support\PublicData;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\StreamedResponse;

/** Isi web publik yang tidak butuh pencarian atau halaman. */
class SiteController extends Controller
{
    /** Lebih dari ini, titik-titik pindah slide tidak lagi muat di ponsel. */
    private const MAX_SLIDES = 8;

    public function settings(): JsonResponse
    {
        return response()->json([
            ...PublicData::settings(SiteSetting::current()),
            // Popup muncul di halaman mana pun, jadi ikut bersama pengaturan.
            'popups' => Popup::query()->published()->current()->orderBy('sort_order')->orderBy('id')->get()
                ->map(fn (Popup $popup) => PublicData::popup($popup)),
        ]);
    }

    public function home(): JsonResponse
    {
        return response()->json([
            'slides' => $this->slides(),
            'events' => Event::query()->published()->upcoming()->orderBy('starts_at')->limit(4)->get()
                ->map(fn (Event $event) => PublicData::event($event, withDescription: true)),
            'news' => News::query()->published()->orderByDesc('is_featured')->latest('published_at')->limit(4)->get()
                ->map(fn (News $news) => PublicData::news($news)),
            'documents' => Document::query()->published()->latest('document_date')->latest('id')->limit(3)->get()
                ->map(fn (Document $document) => PublicData::document($document)),
            'galleries' => $this->albums(6),
        ]);
    }

    public function management(): JsonResponse
    {
        return response()->json([
            'period' => PublicData::management(ManagementPeriod::query()->active()->with('members')->first()),
        ]);
    }

    public function decree(): StreamedResponse
    {
        $period = ManagementPeriod::query()->active()->firstOrFail();
        $disk = Storage::disk('local');

        abort_unless($period->decree_is_public && $period->decree_path && $disk->exists($period->decree_path), 404);

        $extension = pathinfo($period->decree_path, PATHINFO_EXTENSION);

        return $disk->download($period->decree_path, 'sk-pengurus-'.Str::slug($period->label).".{$extension}");
    }

    public function programs(): JsonResponse
    {
        return response()->json([
            'programs' => Program::query()->published()->orderBy('sort_order')->orderBy('id')->get()
                ->map(fn (Program $program) => PublicData::program($program)),
        ]);
    }

    public function youngMembers(): JsonResponse
    {
        return response()->json(YoungMember::query()->published()->orderBy('sort_order')->orderBy('id')->get()
            ->map(fn (YoungMember $member) => PublicData::youngMember($member)));
    }

    public function milestones(): JsonResponse
    {
        return response()->json(Milestone::query()->orderBy('year')->orderBy('sort_order')->get(['id', 'year', 'description']));
    }

    public function galleries(): JsonResponse
    {
        return response()->json($this->albums());
    }

    /** Album yang boleh tampil dan punya foto, terbaru atau terurut lebih dulu. */
    private function albums(?int $limit = null): mixed
    {
        return Gallery::query()->published()->whereNotNull('photos')->orderBy('sort_order')->latest('id')
            ->when($limit, fn ($query) => $query->limit($limit))->get()
            ->filter(fn (Gallery $gallery): bool => $gallery->photoPaths() !== [])
            ->map(fn (Gallery $gallery) => PublicData::gallery($gallery))
            ->values();
    }

    /**
     * Slide beranda: agenda yang belum lewat (terdekat dulu), lalu berita (terbaru dulu).
     * Hanya yang saklar slidernya menyala dan punya gambar.
     */
    private function slides(): mixed
    {
        $events = Event::query()->published()->upcoming()->where('show_in_slider', true)->whereNotNull('poster_path')
            ->orderBy('starts_at')->orderBy('id')->limit(self::MAX_SLIDES)->get()
            ->map(fn (Event $event) => PublicData::eventSlide($event));
        $news = News::query()->published()->where('show_in_slider', true)->whereNotNull('cover_path')
            ->latest('published_at')->latest('id')->limit(self::MAX_SLIDES)->get()
            ->map(fn (News $item) => PublicData::newsSlide($item));

        return $events->toBase()->concat($news)->take(self::MAX_SLIDES)->values();
    }
}
