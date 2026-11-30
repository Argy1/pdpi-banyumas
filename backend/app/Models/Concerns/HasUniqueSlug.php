<?php

namespace App\Models\Concerns;

use Illuminate\Support\Str;

/**
 * Mengisi slug dari judul saat data dibuat. Slug tidak berubah saat judul diubah,
 * supaya tautan yang sudah dibagikan tetap berlaku.
 */
trait HasUniqueSlug
{
    protected static function bootHasUniqueSlug(): void
    {
        static::creating(function (self $model): void {
            $base = Str::limit(Str::slug($model->slug ?: $model->title), 180, '') ?: 'data';
            $slug = $base;

            for ($number = 2; static::query()->where('slug', $slug)->exists(); $number++) {
                $slug = "{$base}-{$number}";
            }

            $model->slug = $slug;
        });
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }
}
