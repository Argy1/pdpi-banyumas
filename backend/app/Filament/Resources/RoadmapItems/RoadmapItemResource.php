<?php

namespace App\Filament\Resources\RoadmapItems;

use App\Enums\ProgramStatus;
use App\Filament\Resources\ContentResource;
use App\Filament\Resources\RoadmapItems\Pages\ManageRoadmapItems;
use App\Models\RoadmapItem;
use BackedEnum;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use UnitEnum;

class RoadmapItemResource extends ContentResource
{
    private const QUARTERS = [1 => 'Triwulan 1', 2 => 'Triwulan 2', 3 => 'Triwulan 3', 4 => 'Triwulan 4'];

    protected static ?string $model = RoadmapItem::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedMap;

    protected static string|UnitEnum|null $navigationGroup = 'Organisasi';

    protected static ?int $navigationSort = 4;

    protected static ?string $modelLabel = 'agenda peta jalan';

    protected static ?string $pluralModelLabel = 'Peta Jalan';

    public static function form(Schema $schema): Schema
    {
        return $schema->columns(3)->components([
            TextInput::make('year')->label('Tahun')->integer()->minValue(2000)->maxValue(2200)->default(now()->year)->required(),
            Select::make('quarter')->label('Triwulan')->options(self::QUARTERS)->required(),
            Select::make('status')->label('Status')->options(ProgramStatus::class)->required(),
            Textarea::make('task')->label('Kegiatan')->rows(3)->required()->maxLength(1000)->columnSpanFull(),
        ]);
    }

    public static function table(Table $table): Table
    {
        $table
            ->columns([
                TextColumn::make('year')->label('Tahun')->sortable(),
                TextColumn::make('quarter')->label('Triwulan')->formatStateUsing(fn (int $state): string => self::QUARTERS[$state] ?? (string) $state),
                TextColumn::make('task')->label('Kegiatan')->wrap()->searchable(),
                TextColumn::make('status')->label('Status')->badge(),
            ])
            ->defaultSort(fn (Builder $query) => $query->orderByDesc('year')->orderBy('quarter'));

        return static::withCrudActions($table);
    }

    public static function getPages(): array
    {
        return [
            'index' => ManageRoadmapItems::route('/'),
        ];
    }
}
