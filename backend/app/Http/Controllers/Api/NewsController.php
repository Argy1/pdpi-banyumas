<?php

namespace App\Http\Controllers\Api;

use App\Models\News;
use App\Support\PublicData;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class NewsController extends ListController
{
    public function index(Request $request): JsonResponse
    {
        $query = News::query()->published();
        $this->search($query, $this->text($request, 'q'), ['title', 'excerpt', 'body']);

        if ($category = $this->text($request, 'category')) {
            $query->where('category', $category);
        }

        match ($this->text($request, 'sort')) {
            'oldest' => $query->oldest('published_at'),
            'popular' => $query->orderByDesc('views')->latest('published_at'),
            default => $query->latest('published_at'),
        };
        $query->orderByDesc('id');

        $featured = News::query()->published()->orderByDesc('is_featured')->latest('published_at')->first();

        return response()->json([
            ...$this->page($query, $request, 6, fn (News $news) => PublicData::news($news)),
            'featured' => $featured ? PublicData::news($featured) : null,
            'stats' => PublicData::stats('berita'),
        ]);
    }

    public function show(string $slug): JsonResponse
    {
        $news = News::query()->published()->where('slug', $slug)->firstOrFail();

        // Hitungan baca tidak mengubah tanggal pembaruan berita.
        News::withoutTimestamps(fn () => $news->increment('views'));

        return response()->json(PublicData::news($news, withBody: true));
    }
}
