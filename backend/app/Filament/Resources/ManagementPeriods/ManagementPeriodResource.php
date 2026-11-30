<?php

namespace App\Filament\Resources\ManagementPeriods;

use App\Filament\Resources\ContentResource;
use App\Filament\Resources\ManagementPeriods\Pages\CreateManagementPeriod;
use App\Filament\Resources\ManagementPeriods\Pages\EditManagementPeriod;
use App\Filament\Resources\ManagementPeriods\Pages\ListManagementPeriods;
use App\Filament\Support\Uploads;
use App\Models\ManagementPeriod;
use BackedEnum;
use Filament\Actions\Action;
use Filament\Forms\Components\DatePicker;
use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use UnitEnum;

class ManagementPeriodResource extends ContentResource
{
    protected static ?string $model = ManagementPeriod::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedUserGroup;

    protected static string|UnitEnum|null $navigationGroup = 'Organisasi';

    protected static ?int $navigationSort = 1;

    protected static ?string $modelLabel = 'masa bakti';

    protected static ?string $pluralModelLabel = 'Pengurus';

    protected static ?string $recordTitleAttribute = 'label';

    public static function form(Schema $schema): Schema
    {
        return $schema->components([
            Section::make('Masa bakti')->columnSpanFull()->columns(2)->schema([
                TextInput::make('label')->label('Nama masa bakti')->placeholder('2026-2029')->required()->maxLength(50),
                Toggle::make('is_active')->label('Masa bakti yang ditampilkan')->inline(false),
                TextInput::make('start_year')->label('Tahun mulai')->integer()->minValue(1973)->maxValue(2200)->required(),
                TextInput::make('end_year')->label('Tahun selesai')->integer()->minValue(1973)->maxValue(2200)->gte('start_year')->required(),
            ]),
            Section::make('Surat Keputusan')->columnSpanFull()->columns(2)->schema([
                TextInput::make('decree_number')->label('Nomor SK')->maxLength(255)->unique(ignoreRecord: true),
                DatePicker::make('decree_date')->label('Tanggal SK'),
                TextInput::make('decree_issuer')->label('Diterbitkan oleh')->maxLength(255)->columnSpanFull(),
                Uploads::privateDocument('decree_path', 'decrees')->label('File SK')->columnSpanFull(),
                Toggle::make('decree_is_public')
                    ->label('SK boleh diunduh pengunjung')
                    ->helperText('Periksa dulu: SK biasanya memuat tanda tangan dan nomor anggota.')
                    ->columnSpanFull(),
            ]),
            Section::make('Susunan pengurus')->columnSpanFull()->schema([
                Repeater::make('members')
                    ->hiddenLabel()
                    ->relationship()
                    ->orderColumn('sort_order')
                    ->collapsible()
                    ->collapsed(fn (string $operation): bool => $operation === 'edit')
                    ->itemLabel(fn (array $state): ?string => filled($state['name'] ?? null)
                        ? trim(($state['position'] ?? '').' · '.$state['name'].' ('.($state['division'] ?? '').')')
                        : null)
                    ->addActionLabel('Tambah pengurus')
                    ->defaultItems(0)
                    ->columns(3)
                    ->schema([
                        TextInput::make('name')->label('Nama dan gelar')->required()->maxLength(255),
                        TextInput::make('position')->label('Jabatan')->required()->maxLength(100),
                        TextInput::make('division')->label('Bidang')->required()->maxLength(255),
                        Uploads::image('photo_path', 'management', 800)->label('Foto')->columnSpanFull(),
                    ]),
            ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        $table
            ->columns([
                TextColumn::make('label')->label('Masa bakti')->searchable(),
                TextColumn::make('decree_number')->label('Nomor SK')->placeholder('-'),
                TextColumn::make('members_count')->label('Jumlah jabatan')->counts('members'),
                IconColumn::make('is_active')->label('Ditampilkan')->boolean(),
            ])
            ->defaultSort('start_year', 'desc');

        return static::withCrudActions($table, [
            Action::make('activate')
                ->label('Tampilkan')
                ->icon(Heroicon::OutlinedCheckCircle)
                ->requiresConfirmation()
                ->visible(fn (ManagementPeriod $record): bool => ! $record->is_active)
                ->action(fn (ManagementPeriod $record) => $record->update(['is_active' => true])),
        ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => ListManagementPeriods::route('/'),
            'create' => CreateManagementPeriod::route('/create'),
            'edit' => EditManagementPeriod::route('/{record}/edit'),
        ];
    }
}
