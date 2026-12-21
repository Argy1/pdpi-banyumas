<?php

namespace App\Models;

use App\Enums\NewsCategory;
use App\Models\Concerns\DeletesUploadedFiles;
use App\Models\Concerns\HasUniqueSlug;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['title', 'slug', 'category', 'excerpt', 'body', 'cover_path', 'author', 'published_at', 'is_featured',
    'show_in_slider', 'show_title', 'show_whole', 'mobile_image_path'])]
class News extends Model
{
    use DeletesUploadedFiles, HasUniqueSlug;

    /** Draf (tanpa tanggal) dan berita terjadwal belum boleh tampil. */
    public function scopePublished(Builder $query): void
    {
        $query->whereNotNull('published_at')->where('published_at', '<=', now());
    }

    protected function uploadedFiles(): array
    {
        return [
            'cover_path' => 'public',
            'mobile_image_path' => 'public',
        ];
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'category' => NewsCategory::class,
            'published_at' => 'datetime',
            'is_featured' => 'boolean',
            'show_in_slider' => 'boolean',
            'show_title' => 'boolean',
            'show_whole' => 'boolean',
            'views' => 'integer',
        ];
    }
}
