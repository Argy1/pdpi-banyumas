<?php

namespace App\Models;

use App\Enums\EventCategory;
use App\Enums\EventFormat;
use App\Enums\RegistrationStatus;
use App\Models\Concerns\DeletesUploadedFiles;
use App\Models\Concerns\HasUniqueSlug;
use App\Models\Concerns\Publishable;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'title', 'slug', 'description', 'category', 'format', 'city', 'venue', 'starts_at', 'ends_at',
    'quota', 'skp', 'poster_path', 'registration_url', 'registration_status', 'is_published',
    'show_in_slider', 'show_title', 'show_whole', 'mobile_image_path',
])]
class Event extends Model
{
    use DeletesUploadedFiles, HasUniqueSlug, Publishable;

    /** Belum selesai: acara tanpa waktu selesai dianggap berlangsung sampai akhir hari mulainya. */
    public function scopeUpcoming(Builder $query): void
    {
        $query->where(function (Builder $query): void {
            $query->where('ends_at', '>=', now())
                ->orWhere(fn (Builder $query) => $query->whereNull('ends_at')->where('starts_at', '>=', today()));
        });
    }

    public function hasEnded(): bool
    {
        return ($this->ends_at ?? $this->starts_at->copy()->endOfDay())->isPast();
    }

    /** Status yang ditampilkan: acara yang sudah lewat selalu tertutup. */
    public function effectiveRegistrationStatus(): RegistrationStatus
    {
        if ($this->hasEnded()) {
            return RegistrationStatus::Closed;
        }

        return $this->registration_status ?? RegistrationStatus::Closed;
    }

    protected function uploadedFiles(): array
    {
        return [
            'poster_path' => 'public',
            'mobile_image_path' => 'public',
        ];
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'category' => EventCategory::class,
            'format' => EventFormat::class,
            'registration_status' => RegistrationStatus::class,
            'starts_at' => 'datetime',
            'ends_at' => 'datetime',
            'quota' => 'integer',
            'skp' => 'decimal:2',
            'is_published' => 'boolean',
            'show_in_slider' => 'boolean',
            'show_title' => 'boolean',
            'show_whole' => 'boolean',
        ];
    }
}
