<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Document;
use App\Models\Event;
use App\Models\Faq;
use App\Models\Gallery;
use App\Models\ManagementPeriod;
use App\Models\Milestone;
use App\Models\News;
use App\Models\Partner;
use App\Models\Popup;
use App\Models\Program;
use App\Models\RoadmapItem;
use App\Models\SiteSetting;
use App\Models\Slide;
use App\Models\YoungMember;
use App\Support\PublicData;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\StreamedResponse;

/** Isi web publik yang tidak butuh pencarian atau halaman. */
class SiteController extends Controller
{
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
            'slides' => Slide::query()->published()->orderBy('sort_order')->orderBy('id')->get()
                ->map(fn (Slide $slide) => PublicData::slide($slide)),
            'stats' => PublicData::stats('beranda'),
            'events' => Event::query()->published()->upcoming()->orderBy('starts_at')->limit(4)->get()
                ->map(fn (Event $event) => PublicData::event($event, withDescription: true)),
            'news' => News::query()->published()->orderByDesc('is_featured')->latest('published_at')->limit(4)->get()
                ->map(fn (News $news) => PublicData::news($news)),
            'documents' => Document::query()->published()->latest('document_date')->latest('id')->limit(3)->get()
                ->map(fn (Document $document) => PublicData::document($document)),
            'galleries' => $this->albums(6),
            'partners' => $this->partnerList(),
        ]);
    }

    public function management(): JsonResponse
    {
        return response()->json([
            'period' => PublicData::management(ManagementPeriod::query()->active()->with('members')->first()),
            'stats' => PublicData::stats('pengurus'),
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
            'roadmap' => RoadmapItem::query()->orderByDesc('year')->orderBy('quarter')->get()
                ->map(fn (RoadmapItem $item): array => [
                    'id' => $item->id,
                    'year' => $item->year,
                    'quarter' => $item->quarter,
                    'status' => $item->status->value,
                    'statusLabel' => $item->status->getLabel(),
                    'task' => $item->task,
                ]),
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

    public function faqs(): JsonResponse
    {
        return response()->json(Faq::query()->orderBy('sort_order')->orderBy('id')->get(['id', 'question', 'answer', 'tag']));
    }

    public function galleries(): JsonResponse
    {
        return response()->json($this->albums());
    }

    public function stats(string $placement): JsonResponse
    {
        return response()->json(PublicData::stats($placement));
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

    private function partnerList(): mixed
    {
        return Partner::query()->orderBy('sort_order')->orderBy('id')->get()
            ->map(fn (Partner $partner) => PublicData::partner($partner));
    }
}
