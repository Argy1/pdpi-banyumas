<?php

namespace App\Filament\Resources\Events;

use App\Enums\EventCategory;
use App\Enums\EventFormat;
use App\Enums\RegistrationStatus;
use App\Filament\Resources\ContentResource;
use App\Filament\Resources\Events\Pages\CreateEvent;
use App\Filament\Resources\Events\Pages\EditEvent;
use App\Filament\Resources\Events\Pages\ListEvents;
use App\Filament\Support\SliderFields;
use App\Filament\Support\Uploads;
use App\Models\Event;
use BackedEnum;
use Filament\Forms\Components\DateTimePicker;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;
use UnitEnum;

class EventResource extends ContentResource
{
    protected static ?string $model = Event::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedCalendarDays;

    protected static string|UnitEnum|null $navigationGroup = 'Konten';

    protected static ?int $navigationSort = 1;

    protected static ?string $modelLabel = 'agenda';

    protected static ?string $pluralModelLabel = 'Agenda';

    protected static ?string $recordTitleAttribute = 'title';

    public static function form(Schema $schema): Schema
    {
        return $schema->components([
            Section::make('Acara')->columnSpanFull()->columns(2)->schema([
                TextInput::make('title')->label('Judul')->required()->maxLength(200)->columnSpanFull(),
                Select::make('category')->label('Kategori')->options(EventCategory::class)->required(),
                Select::make('format')->label('Format')->options(EventFormat::class)->required(),
                DateTimePicker::make('starts_at')->label('Mulai')->seconds(false)->required(),
                DateTimePicker::make('ends_at')->label('Selesai')->seconds(false)->afterOrEqual('starts_at'),
                TextInput::make('city')->label('Kota')->maxLength(100),
                TextInput::make('venue')->label('Tempat')->maxLength(255),
                Textarea::make('description')->label('Deskripsi')->rows(5)->maxLength(5000)->columnSpanFull(),
            ]),
            Section::make('Pendaftaran')->columnSpanFull()->columns(2)->schema([
                Select::make('registration_status')
                    ->label('Status pendaftaran')
                    ->options(RegistrationStatus::class)
                    ->default(RegistrationStatus::Closed)
                    ->required()
                    ->helperText('Acara yang sudah lewat otomatis tampil tertutup.'),
                TextInput::make('registration_url')
                    ->label('Tautan pendaftaran')
                    ->url()
                    ->rule('url:http,https')
                    ->maxLength(2048),
                TextInput::make('quota')->label('Kuota')->integer()->minValue(1)->maxValue(1000000),
                TextInput::make('skp')->label('SKP')->numeric()->minValue(0)->maxValue(999),
            ]),
            Section::make('Tampilan')->columnSpanFull()->columns(2)->schema([
                SliderFields::image(Uploads::image('poster_path', 'events', 1600)->label('Poster'), 'poster')->columnSpanFull(),
                Toggle::make('is_published')->label('Tampilkan di web')->default(true)->columnSpanFull(),
                ...SliderFields::make('events', on: true, whole: true, note: 'Ditekan pengunjung, slide membuka halaman agenda ini. Turun sendiri sesudah acaranya lewat. Paling banyak 8 slide di beranda.'),
            ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        $table
            ->columns([
                TextColumn::make('title')->label('Judul')->searchable()->wrap(),
                TextColumn::make('starts_at')->label('Mulai')->dateTime('d M Y H:i')->sortable(),
                TextColumn::make('city')->label('Kota')->searchable()->placeholder('-'),
                TextColumn::make('category')->label('Kategori')->badge(),
                TextColumn::make('pendaftaran')
                    ->label('Pendaftaran')
                    ->state(fn (Event $record): RegistrationStatus => $record->effectiveRegistrationStatus())
                    ->badge(),
                IconColumn::make('is_published')->label('Tampil')->boolean(),
                IconColumn::make('show_in_slider')->label('Slider')->boolean(),
            ])
            ->defaultSort('starts_at', 'desc')
            ->filters([
                SelectFilter::make('category')->label('Kategori')->options(EventCategory::class),
                SelectFilter::make('format')->label('Format')->options(EventFormat::class),
            ]);

        return static::withCrudActions($table);
    }

    public static function getPages(): array
    {
        return [
            'index' => ListEvents::route('/'),
            'create' => CreateEvent::route('/create'),
            'edit' => EditEvent::route('/{record}/edit'),
        ];
    }
}
