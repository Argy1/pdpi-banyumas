<?php

namespace App\Filament\Resources\Documents;

use App\Enums\DocumentCategory;
use App\Filament\Resources\ContentResource;
use App\Filament\Resources\Documents\Pages\ManageDocuments;
use App\Filament\Support\Uploads;
use App\Models\Document;
use BackedEnum;
use Filament\Forms\Components\DatePicker;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;
use Illuminate\Support\Number;
use UnitEnum;

class DocumentResource extends ContentResource
{
    protected static ?string $model = Document::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedDocumentText;

    protected static string|UnitEnum|null $navigationGroup = 'Konten';

    protected static ?int $navigationSort = 3;

    protected static ?string $modelLabel = 'dokumen';

    protected static ?string $pluralModelLabel = 'Dokumen';

    protected static ?string $recordTitleAttribute = 'title';

    public static function form(Schema $schema): Schema
    {
        return $schema->columns(2)->components([
            TextInput::make('title')->label('Judul')->required()->maxLength(200)->columnSpanFull()
                // Halaman AD/ART di web mengenali berkasnya dari judul dan kategori.
                ->helperText('Agar tampil di halaman AD/ART: pilih kategori Tata Kelola dan tulis "AD", "ART", atau "Anggaran Dasar" pada judul.'),
            Select::make('category')->label('Kategori')->options(DocumentCategory::class)->required(),
            DatePicker::make('document_date')->label('Tanggal dokumen'),
            TextInput::make('version')->label('Versi')->maxLength(20),
            Toggle::make('is_published')->label('Boleh diunduh pengunjung')->inline(false),
            Uploads::privateDocument('file_path', 'documents')->label('File')->required()->columnSpanFull(),
        ]);
    }

    public static function table(Table $table): Table
    {
        $table
            ->columns([
                TextColumn::make('title')->label('Judul')->searchable()->wrap(),
                TextColumn::make('category')->label('Kategori')->badge(),
                TextColumn::make('file_type')->label('Jenis')->formatStateUsing(fn (string $state): string => strtoupper($state))->placeholder('-'),
                TextColumn::make('file_size')->label('Ukuran')->formatStateUsing(fn (int $state): string => Number::fileSize($state, 1))->placeholder('-'),
                TextColumn::make('document_date')->label('Tanggal')->date('d M Y')->sortable()->placeholder('-'),
                IconColumn::make('is_published')->label('Publik')->boolean(),
            ])
            ->defaultSort('created_at', 'desc')
            ->filters([
                SelectFilter::make('category')->label('Kategori')->options(DocumentCategory::class),
            ]);

        return static::withCrudActions($table);
    }

    public static function getPages(): array
    {
        return [
            'index' => ManageDocuments::route('/'),
        ];
    }
}
