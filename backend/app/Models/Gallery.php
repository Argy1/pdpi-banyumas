<?php

namespace App\Models;

use App\Models\Concerns\DeletesUploadedFiles;
use App\Models\Concerns\Publishable;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

/** Satu album: judul dan daftar foto. Foto pertama menjadi sampul. */
#[Fillable(['title', 'category', 'photos', 'taken_on', 'is_published', 'sort_order'])]
class Gallery extends Model
{
    use DeletesUploadedFiles, Publishable;

    protected function uploadedFiles(): array
    {
        return [
            'photos' => 'public',
        ];
    }

    /**
     * Lokasi foto sesuai urutan tampil, tanpa kunci acak dari formulir unggah.
     *
     * @return list<string>
     */
    public function photoPaths(): array
    {
        return array_values(array_filter($this->photos ?? []));
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'photos' => 'array',
            'taken_on' => 'date',
            'is_published' => 'boolean',
            'sort_order' => 'integer',
        ];
    }
}
