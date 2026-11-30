<?php

namespace App\Filament\Resources\YoungMembers;

use App\Filament\Resources\ContentResource;
use App\Filament\Resources\YoungMembers\Pages\ManageYoungMembers;
use App\Filament\Support\Uploads;
use App\Models\YoungMember;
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

class YoungMemberResource extends ContentResource
{
    protected static ?string $model = YoungMember::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedAcademicCap;

    protected static string|UnitEnum|null $navigationGroup = 'Organisasi';

    protected static ?int $navigationSort = 2;

    protected static ?string $modelLabel = 'anggota muda';

    protected static ?string $pluralModelLabel = 'Anggota Muda';

    protected static ?string $recordTitleAttribute = 'name';

    public static function form(Schema $schema): Schema
    {
        return $schema->columns(2)->components([
            TextInput::make('name')->label('Nama')->required()->maxLength(255)->columnSpanFull(),
            TextInput::make('undergraduate_school')->label('Alumni S1')->maxLength(255),
            DatePicker::make('ppds_started_on')->label('Mulai PPDS'),
            Uploads::image('photo_path', 'young-members', 800)->label('Foto')->columnSpanFull(),
            Toggle::make('is_published')
                ->label('Tampilkan di web')
                ->helperText('Aktifkan hanya bila yang bersangkutan setuju datanya ditampilkan.')
                ->columnSpanFull(),
        ]);
    }

    public static function table(Table $table): Table
    {
        $table
            ->columns([
                ImageColumn::make('photo_path')->label('Foto')->disk('public')->circular(),
                TextColumn::make('name')->label('Nama')->searchable(),
                TextColumn::make('undergraduate_school')->label('Alumni S1')->placeholder('-'),
                TextColumn::make('ppds_started_on')->label('Mulai PPDS')->date('M Y')->sortable()->placeholder('-'),
                IconColumn::make('is_published')->label('Tampil')->boolean(),
            ])
            ->defaultSort('sort_order')
            ->reorderable('sort_order');

        return static::withCrudActions($table);
    }

    public static function getPages(): array
    {
        return [
            'index' => ManageYoungMembers::route('/'),
        ];
    }
}
