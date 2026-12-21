<?php

namespace App\Filament\Resources\Slides;

use App\Filament\Resources\ContentResource;
use App\Filament\Resources\Slides\Pages\ManageSlides;
use App\Filament\Support\Links;
use App\Filament\Support\Uploads;
use App\Models\Slide;
use BackedEnum;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use UnitEnum;

class SlideResource extends ContentResource
{
    protected static ?string $model = Slide::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedRectangleStack;

    protected static string|UnitEnum|null $navigationGroup = 'Beranda';

    protected static ?int $navigationSort = -2;

    protected static ?string $modelLabel = 'slide';

    protected static ?string $pluralModelLabel = 'Slider Beranda';

    protected static ?string $recordTitleAttribute = 'title';

    public static function form(Schema $schema): Schema
    {
        return $schema->columns(2)->components([
            TextInput::make('title')->label('Judul')->required()->maxLength(150)
                ->helperText('Tampil besar di atas gambar (bila saklar "Tulis judul di atas gambar" menyala) dan dibacakan pembaca layar.')->columnSpanFull(),
            TextInput::make('subtitle')->label('Teks pendamping (boleh kosong)')->maxLength(200)
                ->helperText('Satu kalimat pendek di bawah judul.')->columnSpanFull(),
            Uploads::image('image_path', 'slides', 1920)->label('Gambar')->required()
                ->helperText('Mendatar, paling pas 1920 × 800 piksel. JPG, PNG, atau WebP, paling besar 10 MB.')->columnSpanFull(),
            Uploads::image('mobile_image_path', 'slides', 1080)->label('Gambar untuk ponsel (boleh kosong)')
                ->helperText('Tegak, paling pas 1080 × 1350 piksel. Bila kosong, ponsel memakai gambar di atas.')->columnSpanFull(),
            Links::input('link_url', 'Tautan saat slide diklik (boleh kosong)'),
            TextInput::make('button_label')->label('Tulisan tombol (boleh kosong)')->maxLength(40)
                ->helperText('Tombol tampil bila tautan juga diisi.'),
            Toggle::make('show_title')->label('Tulis judul di atas gambar')->default(true)
                ->helperText('Matikan untuk poster yang sudah bertulisan.'),
            Toggle::make('show_whole')->label('Tampilkan gambar utuh')
                ->helperText('Nyalakan untuk poster bertulisan supaya tidak terpotong.'),
            Toggle::make('is_published')->label('Tampilkan di web')->default(true),
        ]);
    }

    public static function table(Table $table): Table
    {
        $table
            ->columns([
                ImageColumn::make('image_path')->label('Gambar')->disk('public'),
                TextColumn::make('title')->label('Judul')->searchable()->wrap(),
                TextColumn::make('link_url')->label('Tautan')->limit(40)->placeholder('-'),
                IconColumn::make('is_published')->label('Tampil')->boolean(),
            ])
            ->defaultSort('sort_order')
            ->reorderable('sort_order');

        return static::withCrudActions($table);
    }

    public static function getPages(): array
    {
        return [
            'index' => ManageSlides::route('/'),
        ];
    }
}
