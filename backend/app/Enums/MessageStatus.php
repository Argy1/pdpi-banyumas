<?php

namespace App\Enums;

use Filament\Support\Contracts\HasLabel;

enum MessageStatus: string implements HasLabel
{
    case Unread = 'baru';
    case Read = 'dibaca';
    case Resolved = 'selesai';

    public function getLabel(): string
    {
        return match ($this) {
            self::Unread => 'Baru',
            self::Read => 'Dibaca',
            self::Resolved => 'Selesai',
        };
    }
}
