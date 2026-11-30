<?php

namespace App\Enums;

use Filament\Support\Contracts\HasLabel;

enum ContactTopic: string implements HasLabel
{
    case Membership = 'keanggotaan';
    case Collaboration = 'kolaborasi';
    case Document = 'dokumen';
    case Event = 'event';

    public function getLabel(): string
    {
        return match ($this) {
            self::Membership => 'Keanggotaan',
            self::Collaboration => 'Kolaborasi',
            self::Document => 'Dokumen',
            self::Event => 'Event',
        };
    }
}
