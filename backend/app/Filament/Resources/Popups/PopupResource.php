<?php

namespace App\Filament\Resources\Popups;

use App\Filament\Resources\ContentResource;
use App\Filament\Resources\Popups\Pages\ManagePopups;
use App\Filament\Support\Links;
use App\Filament\Support\Uploads;
use App\Models\Popup;
use App\Models\SiteSetting;
use BackedEnum;
use Filament\Forms\Components\DatePicker;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Forms\Components\ToggleButtons;
use Filament\Schemas\Components\Utilities\Get;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use UnitEnum;

class PopupResource extends ContentResource
{
    protected static ?string $model = Popup::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedChatBubbleBottomCenterText;

    protected static string|UnitEnum|null $navigationGroup = 'Beranda';

    protected static ?int $navigationSort = -1;

    protected static ?string $modelLabel = 'popup';

    protected static ?string $pluralModelLabel = 'Popup';

    protected static ?string $recordTitleAttribute = 'title';

    public static function form(Schema $schema): Schema
    {
        $gambar = fn (Get $get): bool => $get('layout') !== Popup::LAYOUT_SAMBUTAN;

        return $schema->columns(2)->components([
            ToggleButtons::make('layout')->label('Jenis popup')->inline()->live()->required()
                ->options([
                    Popup::LAYOUT_SAMBUTAN => 'Sambutan ketua (teks kiri, foto kanan)',
                    Popup::LAYOUT_GAMBAR => 'Pengumuman (gambar di atas)',
                ])
                ->default(Popup::LAYOUT_GAMBAR)
                ->helperText('Sambutan memakai foto dan nama dari pengaturan Situs, tab Ketua. Popup tampil berurutan sesuai urutan di daftar; tarik untuk mengubahnya.')
                ->columnSpanFull(),
            Uploads::image('image_path', 'popups', 1600)->label('Gambar')->required($gambar)->visible($gambar)->columnSpanFull(),
            TextInput::make('title')->label('Judul (boleh kosong)')->maxLength(150)
                ->helperText(fn (Get $get): ?string => $get('layout') === Popup::LAYOUT_SAMBUTAN ? 'Bila kosong: "Selamat datang di" dan nama cabang.' : null)
                ->columnSpanFull(),
            Textarea::make('text')->label('Teks')->rows(5)->maxLength(500)
                ->required(fn (Get $get): bool => $get('layout') === Popup::LAYOUT_SAMBUTAN)
                ->helperText(fn (Get $get): string => $get('layout') === Popup::LAYOUT_SAMBUTAN ? 'Sambutan singkat, paling banyak 500 huruf.' : 'Boleh kosong.')
                ->columnSpanFull(),
            TextInput::make('button_label')->label('Tulisan tombol (boleh kosong)')->maxLength(40)->requiredWith('button_url')->visible($gambar),
            Links::input('button_url', 'Tautan tombol')->requiredWith('button_label')->visible($gambar),
            DatePicker::make('ends_on')->label('Tampil sampai tanggal (boleh kosong)')
                ->helperText('Sesudah tanggal ini popup tidak muncul lagi.'),
            Toggle::make('is_published')->label('Tampilkan di web')->default(true),
        ]);
    }

    public static function table(Table $table): Table
    {
        $table
            ->columns([
                ImageColumn::make('image_path')->label('Gambar')->disk('public')
                    ->state(fn (Popup $popup): ?string => $popup->layout === Popup::LAYOUT_SAMBUTAN ? SiteSetting::current()->chairman_photo_path : $popup->image_path),
                TextColumn::make('layout')->label('Jenis')->badge()
                    ->formatStateUsing(fn (string $state): string => $state === Popup::LAYOUT_SAMBUTAN ? 'Sambutan' : 'Pengumuman'),
                TextColumn::make('title')->label('Judul')->placeholder('(tanpa judul)')->searchable()->wrap(),
                TextColumn::make('ends_on')->label('Sampai')->date('d M Y')->placeholder('-'),
                IconColumn::make('is_published')->label('Tampil')->boolean(),
            ])
            ->defaultSort('sort_order')
            ->reorderable('sort_order');

        return static::withCrudActions($table);
    }

    public static function getPages(): array
    {
        return [
            'index' => ManagePopups::route('/'),
        ];
    }
}
