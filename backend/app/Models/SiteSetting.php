<?php

namespace App\Models;

use App\Models\Concerns\DeletesUploadedFiles;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'name', 'short_name', 'english_name', 'tagline', 'founded_year', 'coverage_area',
    'address', 'postal_code', 'maps_url', 'email', 'phone', 'whatsapp',
    'contact_person_name', 'contact_person_phone', 'show_contact_person', 'service_hours',
    'instagram_url', 'facebook_url', 'youtube_url', 'x_url', 'membership_url', 'directory_url',
    'logo_path', 'hero_image_path', 'hero_cards', 'hero_title', 'hero_subtitle', 'hero_credit',
    'chairman_name', 'chairman_photo_path', 'chairman_greeting_title', 'chairman_greeting', 'chairman_quote',
    'popup_enabled', 'popup_text',
    'history', 'vision', 'mission', 'mars_audio_path', 'mars_score_path',
])]
class SiteSetting extends Model
{
    use DeletesUploadedFiles;

    public const DEFAULT_NAME = 'PDPI Cabang Banyumas';

    /** Direktori anggota PDPI pusat, sudah tersaring cabang ini. */
    public const DEFAULT_DIRECTORY_URL = 'https://www.direktoripdpi.com/anggota?pd=Cabang+Banyumas';

    /** Satu-satunya baris pengaturan; dibuat bila belum ada. */
    public static function current(): self
    {
        return static::query()->orderBy('id')->first()
            ?? static::query()->create(['name' => self::DEFAULT_NAME, 'directory_url' => self::DEFAULT_DIRECTORY_URL])->refresh();
    }

    protected function uploadedFiles(): array
    {
        return [
            'logo_path' => 'public',
            'hero_image_path' => 'public',
            'hero_cards.*.image_path' => 'public',
            'chairman_photo_path' => 'public',
            'mars_audio_path' => 'public',
            'mars_score_path' => 'public',
        ];
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'founded_year' => 'integer',
            'show_contact_person' => 'boolean',
            'popup_enabled' => 'boolean',
            'hero_cards' => 'array',
            'mission' => 'array',
        ];
    }
}
