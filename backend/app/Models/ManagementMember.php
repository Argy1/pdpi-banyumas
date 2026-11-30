<?php

namespace App\Models;

use App\Models\Concerns\DeletesUploadedFiles;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['management_period_id', 'name', 'position', 'division', 'photo_path', 'sort_order'])]
class ManagementMember extends Model
{
    use DeletesUploadedFiles;

    /**
     * @return BelongsTo<ManagementPeriod, $this>
     */
    public function period(): BelongsTo
    {
        return $this->belongsTo(ManagementPeriod::class, 'management_period_id');
    }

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
            'sort_order' => 'integer',
        ];
    }
}
