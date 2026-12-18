<?php

namespace App\Filament\Resources\Galleries;

use App\Filament\Resources\ContentResource;
use App\Filament\Resources\Galleries\Pages\ManageGalleries;
use App\Filament\Support\Uploads;
use App\Models\Gallery;
use BackedEnum;
use Filament\Forms\Components\DatePicker;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use UnitEnum;

class GalleryResource extends ContentResource
{
    protected static ?string $model = Gallery::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedPhoto;

    protected static string|UnitEnum|null $navigationGroup = 'Konten';

    protected static ?int $navigationSort = 4;

    protected static ?string $modelLabel = 'album';

    protected static ?string $pluralModelLabel = 'Galeri';

    protected static ?string $recordTitleAttribute = 'title';

    public static function form(Schema $schema): Schema
    {
        return $schema->columns(2)->components([
            TextInput::make('title')->label('Judul')->required()->maxLength(200)->columnSpanFull(),
            TextInput::make('category')->label('Kategori')->maxLength(100),
            DatePicker::make('taken_on')->label('Tanggal foto'),
            Uploads::images('photos', 'gallery', 1920)->label('Foto')->required()->columnSpanFull(),
            Toggle::make('is_published')->label('Tampilkan di web'),
        ]);
    }

    public static function table(Table $table): Table
    {
        $table
            ->columns([
                ImageColumn::make('photos')->label('Foto')->disk('public')->stacked()->limit(3)->limitedRemainingText(),
                TextColumn::make('title')->label('Judul')->searchable()->wrap(),
                TextColumn::make('photo_count')->label('Jumlah')->state(fn (Gallery $record): string => count($record->photoPaths()).' foto'),
                TextColumn::make('category')->label('Kategori')->placeholder('-'),
                TextColumn::make('taken_on')->label('Tanggal')->date('d M Y')->placeholder('-'),
                IconColumn::make('is_published')->label('Tampil')->boolean(),
            ])
            ->defaultSort('sort_order')
            ->reorderable('sort_order');

        return static::withCrudActions($table);
    }

    public static function getPages(): array
    {
        return [
            'index' => ManageGalleries::route('/'),
        ];
    }
}
