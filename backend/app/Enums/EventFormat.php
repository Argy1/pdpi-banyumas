<?php

namespace App\Enums;

use Filament\Support\Contracts\HasLabel;

enum EventFormat: string implements HasLabel
{
    case Offline = 'offline';
    case Online = 'online';
    case Hybrid = 'hybrid';

    public function getLabel(): string
    {
        return match ($this) {
            self::Offline => 'Luring',
            self::Online => 'Daring',
            self::Hybrid => 'Campuran',
        };
    }
}
