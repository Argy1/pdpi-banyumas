<?php

namespace App\Enums;

use Filament\Support\Contracts\HasLabel;

enum DocumentCategory: string implements HasLabel
{
    case Organisation = 'organisasi';
    case Governance = 'tata-kelola';
    case Clinical = 'klinis';
    case Administrative = 'administratif';
    case Report = 'laporan';

    public function getLabel(): string
    {
        return match ($this) {
            self::Organisation => 'Organisasi',
            self::Governance => 'Tata Kelola',
            self::Clinical => 'Klinis',
            self::Administrative => 'Administratif',
            self::Report => 'Laporan',
        };
    }
}
