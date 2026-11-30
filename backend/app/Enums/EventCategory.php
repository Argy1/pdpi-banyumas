<?php

namespace App\Enums;

use Filament\Support\Contracts\HasLabel;

enum EventCategory: string implements HasLabel
{
    case Scientific = 'ilmiah';
    case Training = 'pelatihan';
    case Advocacy = 'advokasi';
    case CommunityService = 'pengabdian';
    case Partnership = 'kemitraan';

    public function getLabel(): string
    {
        return match ($this) {
            self::Scientific => 'Ilmiah',
            self::Training => 'Pelatihan',
            self::Advocacy => 'Advokasi',
            self::CommunityService => 'Pengabdian',
            self::Partnership => 'Kemitraan',
        };
    }
}
