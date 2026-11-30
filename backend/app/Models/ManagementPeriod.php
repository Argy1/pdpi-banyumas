<?php

namespace App\Models;

use App\Models\Concerns\DeletesUploadedFiles;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable([
    'label', 'start_year', 'end_year', 'decree_number', 'decree_issuer', 'decree_date',
    'decree_path', 'decree_is_public', 'is_active',
])]
class ManagementPeriod extends Model
{
    use DeletesUploadedFiles;

    protected static function booted(): void
    {
        // Hanya satu masa bakti yang aktif.
        static::saved(function (self $period): void {
            if ($period->is_active) {
                static::query()->whereKeyNot($period->getKey())->where('is_active', true)->update(['is_active' => false]);
            }
        });

        // Dihapus satu per satu (bukan lewat cascade database) agar foto mereka ikut terhapus.
        static::deleting(function (self $period): void {
            $period->members->each->delete();
        });
    }

    /**
     * @return HasMany<ManagementMember, $this>
     */
    public function members(): HasMany
    {
        return $this->hasMany(ManagementMember::class)->orderBy('sort_order')->orderBy('id');
    }

    public function scopeActive(Builder $query): void
    {
        $query->where('is_active', true);
    }

    /** Orang yang merangkap jabatan dihitung satu kali. */
    public function uniqueMemberCount(): int
    {
        return $this->members()->reorder()->distinct()->count('name');
    }

    protected function uploadedFiles(): array
    {
        return [
            'decree_path' => 'local',
        ];
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'start_year' => 'integer',
            'end_year' => 'integer',
            'decree_date' => 'date',
            'decree_is_public' => 'boolean',
            'is_active' => 'boolean',
        ];
    }
}
