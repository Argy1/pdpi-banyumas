<?php

namespace App\Filament\Support;

use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Components\Component;
use Filament\Schemas\Components\Utilities\Get;

/** Saklar slider beranda, sama persis di formulir Agenda dan Berita. */
class SliderFields
{
    /**
     * Gambar utama isian ini dipakai sebagai gambar slide, jadi wajib selama saklarnya menyala.
     */
    public static function image(FileUpload $image, string $name): FileUpload
    {
        return $image
            ->required(fn (Get $get): bool => (bool) $get('show_in_slider'))
            ->validationMessages(['required' => "Unggah {$name} dulu, atau matikan saklar \"Tampilkan di slider beranda\"."]);
    }

    /** @return list<Component> */
    public static function make(string $directory, bool $on, bool $whole, string $note): array
    {
        $shown = fn (Get $get): bool => (bool) $get('show_in_slider');

        return [
            Toggle::make('show_in_slider')->label('Tampilkan di slider beranda')->default($on)->live()
                ->helperText($note)->columnSpanFull(),
            Toggle::make('show_title')->label('Tulis judul di slide')->default(true)->visible($shown)
                ->helperText('Matikan bila gambarnya sudah memuat judul.'),
            Toggle::make('show_whole')->label('Tampilkan gambar utuh')->default($whole)->visible($shown)
                ->helperText('Nyalakan untuk poster supaya tidak terpotong; matikan untuk foto kegiatan.'),
            Uploads::image('mobile_image_path', $directory, 1080)->label('Gambar untuk ponsel (boleh kosong)')->visible($shown)
                ->helperText('Tegak, paling pas 1080 × 1350 piksel. Bila kosong, ponsel memakai gambar utama.')->columnSpanFull(),
        ];
    }
}
