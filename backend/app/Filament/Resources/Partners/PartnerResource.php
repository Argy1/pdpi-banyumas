<?php

namespace App\Filament\Resources\Partners;

use App\Filament\Resources\ContentResource;
use App\Filament\Resources\Partners\Pages\ManagePartners;
use App\Filament\Support\Uploads;
use App\Models\Partner;
use BackedEnum;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use UnitEnum;

class PartnerResource extends ContentResource
{
    protected static ?string $model = Partner::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedBuildingOffice2;

    protected static string|UnitEnum|null $navigationGroup = 'Beranda';

    protected static ?int $navigationSort = 1;

    protected static ?string $modelLabel = 'mitra';

    protected static ?string $pluralModelLabel = 'Mitra';

    protected static ?string $recordTitleAttribute = 'name';

    public static function form(Schema $schema): Schema
    {
        return $schema->columns(2)->components([
            TextInput::make('name')->label('Nama')->required()->maxLength(255)->columnSpanFull(),
            TextInput::make('abbreviation')->label('Singkatan')->maxLength(20),
            TextInput::make('url')->label('Situs')->url()->rule('url:http,https')->maxLength(2048),
            Uploads::image('logo_path', 'partners', 600)->label('Logo')->columnSpanFull(),
        ]);
    }

    public static function table(Table $table): Table
    {
        $table
            ->columns([
                ImageColumn::make('logo_path')->label('Logo')->disk('public'),
                TextColumn::make('name')->label('Nama')->searchable()->wrap(),
                TextColumn::make('abbreviation')->label('Singkatan')->placeholder('-'),
                TextColumn::make('url')->label('Situs')->limit(40)->placeholder('-'),
            ])
            ->defaultSort('sort_order')
            ->reorderable('sort_order');

        return static::withCrudActions($table);
    }

    public static function getPages(): array
    {
        return [
            'index' => ManagePartners::route('/'),
        ];
    }
}
