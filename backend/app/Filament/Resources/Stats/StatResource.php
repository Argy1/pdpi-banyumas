<?php

namespace App\Filament\Resources\Stats;

use App\Enums\StatPlacement;
use App\Filament\Resources\ContentResource;
use App\Filament\Resources\Stats\Pages\ManageStats;
use App\Models\Stat;
use BackedEnum;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;
use UnitEnum;

class StatResource extends ContentResource
{
    protected static ?string $model = Stat::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedChartBar;

    protected static string|UnitEnum|null $navigationGroup = 'Beranda';

    protected static ?int $navigationSort = 3;

    protected static ?string $modelLabel = 'angka statistik';

    protected static ?string $pluralModelLabel = 'Statistik';

    protected static ?string $recordTitleAttribute = 'label';

    public static function form(Schema $schema): Schema
    {
        return $schema->columns(2)->components([
            TextInput::make('label')->label('Keterangan')->required()->maxLength(255)->columnSpanFull(),
            TextInput::make('value')->label('Angka')->integer()->minValue(0)->maxValue(1000000000)->required(),
            TextInput::make('suffix')->label('Akhiran')->placeholder('+ atau %')->maxLength(20),
            Select::make('placement')
                ->label('Tampil di halaman')
                ->options(StatPlacement::class)
                ->required()
                ->helperText('Isi hanya angka yang ada sumbernya.'),
        ]);
    }

    public static function table(Table $table): Table
    {
        $table
            ->columns([
                TextColumn::make('label')->label('Keterangan')->searchable()->wrap(),
                TextColumn::make('value')->label('Angka')->formatStateUsing(fn (Stat $record): string => $record->value.$record->suffix),
                TextColumn::make('placement')->label('Halaman')->badge(),
            ])
            ->defaultSort('sort_order')
            ->reorderable('sort_order')
            ->filters([
                SelectFilter::make('placement')->label('Halaman')->options(StatPlacement::class),
            ]);

        return static::withCrudActions($table);
    }

    public static function getPages(): array
    {
        return [
            'index' => ManageStats::route('/'),
        ];
    }
}
