<?php

namespace App\Http\Controllers\Api;

use App\Models\Event;
use App\Support\PublicData;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class EventController extends ListController
{
    public function index(Request $request): JsonResponse
    {
        $query = Event::query()->published();
        $this->search($query, $this->text($request, 'q'), ['title', 'city', 'venue']);

        foreach (['city', 'format', 'category'] as $filter) {
            if ($value = $this->text($request, $filter)) {
                $query->where($filter, $value);
            }
        }

        $query->orderBy('starts_at', $this->text($request, 'sort') === 'oldest' ? 'asc' : 'desc')->orderBy('id');

        return response()->json([
            ...$this->page($query, $request, 6, fn (Event $event) => PublicData::event($event)),
            'facets' => [
                'cities' => Event::query()->published()->whereNotNull('city')->where('city', '!=', '')
                    ->distinct()->orderBy('city')->pluck('city'),
            ],
            'stats' => PublicData::stats('event'),
        ]);
    }

    public function show(string $slug): JsonResponse
    {
        $event = Event::query()->published()->where('slug', $slug)->firstOrFail();

        return response()->json(PublicData::event($event, withDescription: true));
    }
}
