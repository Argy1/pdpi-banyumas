<?php

namespace App\Models;

use App\Models\Concerns\DeletesUploadedFiles;
use App\Models\Concerns\Publishable;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

/** Satu gambar di slider beranda. */
#[Fillable(['title', 'image_path', 'mobile_image_path', 'link_url', 'show_whole', 'is_published', 'sort_order'])]
class Slide extends Model
{
    use DeletesUploadedFiles, Publishable;

    protected function uploadedFiles(): array
    {
        return [
            'image_path' => 'public',
            'mobile_image_path' => 'public',
        ];
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'show_whole' => 'boolean',
            'is_published' => 'boolean',
            'sort_order' => 'integer',
        ];
    }
}
