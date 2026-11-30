<?php

namespace App\Http\Controllers\Api;

use App\Models\Document;
use App\Support\PublicData;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\StreamedResponse;

class DocumentController extends ListController
{
    private const DATE = 'COALESCE(document_date, DATE(created_at))';

    public function index(Request $request): JsonResponse
    {
        $query = Document::query()->published();
        $this->search($query, $this->text($request, 'q'), ['title']);

        if ($category = $this->text($request, 'category')) {
            $query->where('category', $category);
        }

        if ($type = $this->text($request, 'type')) {
            $query->where('file_type', $type);
        }

        $year = $this->text($request, 'year');

        if (preg_match('/^\d{4}$/', $year)) {
            $query->whereRaw(self::DATE.' between ? and ?', ["{$year}-01-01", "{$year}-12-31"]);
        }

        match ($this->text($request, 'sort')) {
            'az' => $query->orderBy('title'),
            'oldest' => $query->orderByRaw(self::DATE.' asc'),
            default => $query->orderByRaw(self::DATE.' desc'),
        };
        $query->orderByDesc('id');

        $published = Document::query()->published()->get(['file_type', 'document_date', 'created_at']);

        return response()->json([
            ...$this->page($query, $request, 10, fn (Document $document) => PublicData::document($document)),
            'facets' => [
                'types' => $published->pluck('file_type')->filter()->unique()->sort()->values(),
                'years' => $published->map(fn (Document $d) => ($d->document_date ?? $d->created_at)->format('Y'))
                    ->unique()->sortDesc()->values(),
            ],
            'stats' => PublicData::stats('dokumen'),
        ]);
    }

    public function download(int $id): StreamedResponse
    {
        $document = Document::query()->published()->findOrFail($id);
        $disk = Storage::disk('local');

        abort_unless($disk->exists($document->file_path), 404);

        $name = (Str::slug($document->title) ?: 'dokumen').'.'.($document->file_type ?: 'pdf');

        return $disk->download($document->file_path, $name);
    }
}
