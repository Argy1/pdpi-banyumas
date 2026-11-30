<?php

namespace App\Models;

use App\Models\Concerns\DeletesUploadedFiles;
use App\Models\Concerns\Publishable;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['name', 'undergraduate_school', 'ppds_started_on', 'photo_path', 'is_published', 'sort_order'])]
class YoungMember extends Model
{
    use DeletesUploadedFiles, Publishable;

    protected function uploadedFiles(): array
    {
        return [
            'photo_path' => 'public',
        ];
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'ppds_started_on' => 'date',
            'is_published' => 'boolean',
            'sort_order' => 'integer',
        ];
    }
}
