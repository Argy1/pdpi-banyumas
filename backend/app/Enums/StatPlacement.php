<?php

namespace App\Enums;

use Filament\Support\Contracts\HasLabel;

enum StatPlacement: string implements HasLabel
{
    case Home = 'beranda';
    case About = 'profil';
    case Management = 'pengurus';
    case Programs = 'program';
    case Events = 'event';
    case News = 'berita';
    case Documents = 'dokumen';
    case Contact = 'kontak';

    public function getLabel(): string
    {
        return match ($this) {
            self::Home => 'Beranda',
            self::About => 'Profil',
            self::Management => 'Pengurus',
            self::Programs => 'Program',
            self::Events => 'Event',
            self::News => 'Berita',
            self::Documents => 'Dokumen',
            self::Contact => 'Kontak',
        };
    }
}
