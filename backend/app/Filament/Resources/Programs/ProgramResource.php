<?php

namespace App\Filament\Resources\Programs;

use App\Enums\ProgramPillar;
use App\Enums\ProgramStatus;
use App\Filament\Resources\ContentResource;
use App\Filament\Resources\Programs\Pages\ManagePrograms;
use App\Models\Program;
use BackedEnum;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;
use UnitEnum;

class ProgramResource extends ContentResource
{
    protected static ?string $model = Program::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedClipboardDocumentList;

    protected static string|UnitEnum|null $navigationGroup = 'Organisasi';

    protected static ?int $navigationSort = 3;

    protected static ?string $modelLabel = 'program';

    protected static ?string $pluralModelLabel = 'Program';

    protected static ?string $recordTitleAttribute = 'title';

    public static function form(Schema $schema): Schema
    {
        return $schema->columns(2)->components([
            TextInput::make('title')->label('Judul')->required()->maxLength(200)->columnSpanFull(),
            Select::make('pillar')->label('Pilar')->options(ProgramPillar::class)->required(),
            Select::make('status')->label('Status')->options(ProgramStatus::class)->required(),
            TextInput::make('output')->label('Keluaran')->maxLength(255),
            TextInput::make('outcome')->label('Hasil')->maxLength(255),
            TextInput::make('beneficiary')->label('Penerima manfaat')->maxLength(255),
            Toggle::make('is_published')->label('Tampilkan di web')->inline(false),
        ]);
    }

    public static function table(Table $table): Table
    {
        $table
            ->columns([
                TextColumn::make('title')->label('Judul')->searchable()->wrap(),
                TextColumn::make('pillar')->label('Pilar')->badge(),
                TextColumn::make('status')->label('Status')->badge(),
                IconColumn::make('is_published')->label('Tampil')->boolean(),
            ])
            ->defaultSort('sort_order')
            ->reorderable('sort_order')
            ->filters([
                SelectFilter::make('pillar')->label('Pilar')->options(ProgramPillar::class),
                SelectFilter::make('status')->label('Status')->options(ProgramStatus::class),
            ]);

        return static::withCrudActions($table);
    }

    public static function getPages(): array
    {
        return [
            'index' => ManagePrograms::route('/'),
        ];
    }
}
