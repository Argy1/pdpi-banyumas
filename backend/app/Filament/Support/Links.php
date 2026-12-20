<?php

namespace App\Filament\Support;

use Filament\Forms\Components\TextInput;

/** Isian tautan yang menerima alamat luar (http/https) maupun halaman di web ini ("/event/..."). */
class Links
{
    public const PATTERN = '#^(https?://|/(?!/))\S*$#i';

    public static function input(string $name, string $label): TextInput
    {
        return TextInput::make($name)
            ->label($label)
            ->maxLength(2048)
            ->rule('regex:'.self::PATTERN)
            ->validationMessages(['regex' => 'Isi alamat lengkap (https://...) atau halaman di web ini yang diawali "/".'])
            ->placeholder('https://... atau /event');
    }
}
