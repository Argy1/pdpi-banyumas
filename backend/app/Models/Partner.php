<?php

namespace App\Models;

use App\Models\Concerns\DeletesUploadedFiles;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['name', 'abbreviation', 'logo_path', 'url', 'sort_order'])]
class Partner extends Model
{
    use DeletesUploadedFiles;

    protected function uploadedFiles(): array
    {
        return [
            'logo_path' => 'public',
        ];
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'sort_order' => 'integer',
        ];
    }
}
