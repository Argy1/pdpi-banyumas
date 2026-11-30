<?php

namespace App\Enums;

use Filament\Support\Contracts\HasLabel;

enum ProgramStatus: string implements HasLabel
{
    case Running = 'berjalan';
    case Planned = 'rencana';
    case Done = 'selesai';

    public function getLabel(): string
    {
        return match ($this) {
            self::Running => 'Berjalan',
            self::Planned => 'Rencana',
            self::Done => 'Selesai',
        };
    }
}
