<?php

namespace App\Filament\Resources\Milestones;

use App\Filament\Resources\ContentResource;
use App\Filament\Resources\Milestones\Pages\ManageMilestones;
use App\Models\Milestone;
use BackedEnum;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use UnitEnum;

class MilestoneResource extends ContentResource
{
    protected static ?string $model = Milestone::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedClock;

    protected static string|UnitEnum|null $navigationGroup = 'Organisasi';

    protected static ?int $navigationSort = 5;

    protected static ?string $modelLabel = 'tonggak sejarah';

    protected static ?string $pluralModelLabel = 'Sejarah';

    public static function form(Schema $schema): Schema
    {
        return $schema->components([
            TextInput::make('year')->label('Tahun')->integer()->minValue(1900)->maxValue(2200)->required(),
            Textarea::make('description')->label('Peristiwa')->rows(3)->required()->maxLength(1000),
        ]);
    }

    public static function table(Table $table): Table
    {
        $table
            ->columns([
                TextColumn::make('year')->label('Tahun')->sortable(),
                TextColumn::make('description')->label('Peristiwa')->wrap()->searchable(),
            ])
            ->defaultSort('year');

        return static::withCrudActions($table);
    }

    public static function getPages(): array
    {
        return [
            'index' => ManageMilestones::route('/'),
        ];
    }
}
