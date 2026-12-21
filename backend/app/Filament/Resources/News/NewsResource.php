<?php

namespace App\Filament\Resources\News;

use App\Enums\NewsCategory;
use App\Filament\Resources\ContentResource;
use App\Filament\Resources\News\Pages\CreateNews;
use App\Filament\Resources\News\Pages\EditNews;
use App\Filament\Resources\News\Pages\ListNews;
use App\Filament\Support\SliderFields;
use App\Filament\Support\Uploads;
use App\Models\News;
use BackedEnum;
use Filament\Actions\Action;
use Filament\Forms\Components\DateTimePicker;
use Filament\Forms\Components\RichEditor;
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

class NewsResource extends ContentResource
{
    protected static ?string $model = News::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedNewspaper;

    protected static string|UnitEnum|null $navigationGroup = 'Konten';

    protected static ?int $navigationSort = 2;

    protected static ?string $modelLabel = 'berita';

    protected static ?string $pluralModelLabel = 'Berita';

    protected static ?string $recordTitleAttribute = 'title';

    public static function form(Schema $schema): Schema
    {
        return $schema->components([
            Section::make('Isi berita')->columnSpanFull()->schema([
                TextInput::make('title')->label('Judul')->required()->maxLength(200),
                Textarea::make('excerpt')->label('Ringkasan')->rows(3)->maxLength(500),
                RichEditor::make('body')
                    ->label('Isi')
                    ->required()
                    // Lampiran gambar di dalam teks sengaja tidak disediakan.
                    ->toolbarButtons([
                        ['bold', 'italic', 'underline', 'link'],
                        ['h2', 'h3', 'blockquote', 'bulletList', 'orderedList'],
                        ['undo', 'redo'],
                    ]),
            ]),
            Section::make('Penerbitan')->columnSpanFull()->columns(2)->schema([
                Select::make('category')->label('Kategori')->options(NewsCategory::class)->required(),
                TextInput::make('author')->label('Penulis')->maxLength(150),
                DateTimePicker::make('published_at')
                    ->label('Tanggal terbit')
                    ->seconds(false)
                    ->helperText('Kosongkan untuk menyimpan sebagai draf. Tanggal mendatang berarti terjadwal.'),
                Toggle::make('is_featured')->label('Jadikan berita utama')->inline(false),
                SliderFields::image(Uploads::image('cover_path', 'news', 1600)->label('Foto sampul'), 'foto sampul')->columnSpanFull(),
            ]),
            Section::make('Slider beranda')->columnSpanFull()->columns(2)->schema([
                ...SliderFields::make('news', on: false, whole: false, note: 'Ditekan pengunjung, slide membuka berita ini. Tampil sesudah berita terbit, sampai saklar ini dimatikan. Paling banyak 8 slide di beranda.'),
            ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        $table
            ->columns([
                TextColumn::make('title')->label('Judul')->searchable()->wrap(),
                TextColumn::make('category')->label('Kategori')->badge(),
                TextColumn::make('status')
                    ->label('Status')
                    ->state(fn (News $record): string => self::statusOf($record))
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'Terbit' => 'success',
                        'Terjadwal' => 'warning',
                        default => 'gray',
                    }),
                TextColumn::make('published_at')->label('Tanggal terbit')->dateTime('d M Y H:i')->sortable()->placeholder('-'),
                IconColumn::make('is_featured')->label('Utama')->boolean(),
                IconColumn::make('show_in_slider')->label('Slider')->boolean(),
            ])
            ->defaultSort('created_at', 'desc')
            ->filters([
                SelectFilter::make('category')->label('Kategori')->options(NewsCategory::class),
            ]);

        return static::withCrudActions($table, [
            Action::make('publish')
                ->label('Terbitkan')
                ->icon(Heroicon::OutlinedPaperAirplane)
                ->requiresConfirmation()
                ->visible(fn (News $record): bool => self::statusOf($record) !== 'Terbit')
                ->action(fn (News $record) => $record->update(['published_at' => now()])),
            Action::make('unpublish')
                ->label('Jadikan draf')
                ->icon(Heroicon::OutlinedEyeSlash)
                ->color('gray')
                ->requiresConfirmation()
                ->visible(fn (News $record): bool => $record->published_at !== null)
                ->action(fn (News $record) => $record->update(['published_at' => null])),
        ]);
    }

    private static function statusOf(News $record): string
    {
        return match (true) {
            $record->published_at === null => 'Draf',
            $record->published_at->isFuture() => 'Terjadwal',
            default => 'Terbit',
        };
    }

    public static function getPages(): array
    {
        return [
            'index' => ListNews::route('/'),
            'create' => CreateNews::route('/create'),
            'edit' => EditNews::route('/{record}/edit'),
        ];
    }
}
