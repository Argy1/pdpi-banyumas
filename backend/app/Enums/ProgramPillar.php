<?php

namespace App\Enums;

use Filament\Support\Contracts\HasLabel;

enum ProgramPillar: string implements HasLabel
{
    case Education = 'Pendidikan';
    case Scientific = 'Ilmiah';
    case CommunityService = 'Pengabdian';
    case Partnership = 'Kemitraan';

    public function getLabel(): string
    {
        return match ($this) {
            self::Education => 'Pendidikan',
            self::Scientific => 'Ilmiah',
            self::CommunityService => 'Pengabdian',
            self::Partnership => 'Kemitraan',
        };
    }
}
