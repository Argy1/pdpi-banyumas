<?php

namespace App\Models;

use App\Models\Concerns\DeletesUploadedFiles;
use App\Models\Concerns\Publishable;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['title', 'category', 'image_path', 'taken_on', 'is_published', 'sort_order'])]
class Gallery extends Model
{
    use DeletesUploadedFiles, Publishable;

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
            'taken_on' => 'date',
            'is_published' => 'boolean',
            'sort_order' => 'integer',
        ];
    }
}
