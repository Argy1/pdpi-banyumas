<?php

namespace App\Enums;

use Filament\Support\Contracts\HasLabel;

enum NewsCategory: string implements HasLabel
{
    case Organisation = 'organisasi';
    case Scientific = 'ilmiah';
    case Activity = 'kegiatan';
    case CommunityService = 'pengabdian';
    case Partnership = 'kemitraan';
    case Advocacy = 'advokasi';

    public function getLabel(): string
    {
        return match ($this) {
            self::Organisation => 'Organisasi',
            self::Scientific => 'Ilmiah',
            self::Activity => 'Kegiatan',
            self::CommunityService => 'Pengabdian',
            self::Partnership => 'Kemitraan',
            self::Advocacy => 'Advokasi',
        };
    }
}
