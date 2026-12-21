<?php

namespace App\Models;

use App\Models\Concerns\DeletesUploadedFiles;
use App\Models\Concerns\Publishable;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

/**
 * Satu halaman popup. Jenis "gambar" adalah pengumuman bergambar; jenis "sambutan" menampilkan
 * foto dan nama ketua dari pengaturan situs, jadi tidak punya gambar sendiri.
 */
#[Fillable(['layout', 'image_path', 'title', 'text', 'button_label', 'button_url', 'ends_on', 'is_published', 'sort_order'])]
class Popup extends Model
{
    use DeletesUploadedFiles, Publishable;

    public const LAYOUT_GAMBAR = 'gambar';

    public const LAYOUT_SAMBUTAN = 'sambutan';

    /** Yang belum lewat tanggal akhirnya; tanpa tanggal berarti selalu berlaku. */
    public function scopeCurrent(Builder $query): void
    {
        $query->where(fn (Builder $inner) => $inner->whereNull('ends_on')->orWhereDate('ends_on', '>=', today()->toDateString()));
    }

    protected function uploadedFiles(): array
    {
        return [
            'image_path' => 'public',
        ];
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'ends_on' => 'date',
            'is_published' => 'boolean',
            'sort_order' => 'integer',
        ];
    }
}
