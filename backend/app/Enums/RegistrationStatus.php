<?php

namespace App\Enums;

use Filament\Support\Contracts\HasLabel;

enum RegistrationStatus: string implements HasLabel
{
    case Open = 'open';
    case Limited = 'limited';
    case Closed = 'closed';

    public function getLabel(): string
    {
        return match ($this) {
            self::Open => 'Dibuka',
            self::Limited => 'Kuota terbatas',
            self::Closed => 'Ditutup',
        };
    }
}
