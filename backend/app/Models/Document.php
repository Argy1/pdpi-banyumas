<?php

namespace App\Models;

use App\Enums\DocumentCategory;
use App\Models\Concerns\DeletesUploadedFiles;
use App\Models\Concerns\Publishable;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

#[Fillable(['title', 'category', 'file_path', 'file_type', 'file_size', 'version', 'document_date', 'is_published'])]
class Document extends Model
{
    use DeletesUploadedFiles, Publishable;

    protected static function booted(): void
    {
        // Jenis dan ukuran dibaca dari file, tidak diketik admin.
        static::saving(function (self $document): void {
            if (! $document->isDirty('file_path')) {
                return;
            }

            $disk = Storage::disk('local');
            $document->file_type = strtolower(pathinfo((string) $document->file_path, PATHINFO_EXTENSION)) ?: null;
            $document->file_size = $disk->exists($document->file_path) ? $disk->size($document->file_path) : null;
        });
    }

    protected function uploadedFiles(): array
    {
        return [
            'file_path' => 'local',
        ];
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'category' => DocumentCategory::class,
            'file_size' => 'integer',
            'document_date' => 'date',
            'is_published' => 'boolean',
        ];
    }
}
