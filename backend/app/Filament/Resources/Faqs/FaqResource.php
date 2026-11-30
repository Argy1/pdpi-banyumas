<?php

namespace App\Filament\Resources\Faqs;

use App\Filament\Resources\ContentResource;
use App\Filament\Resources\Faqs\Pages\ManageFaqs;
use App\Models\Faq;
use BackedEnum;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use UnitEnum;

class FaqResource extends ContentResource
{
    protected static ?string $model = Faq::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedQuestionMarkCircle;

    protected static string|UnitEnum|null $navigationGroup = 'Beranda';

    protected static ?int $navigationSort = 2;

    protected static ?string $modelLabel = 'tanya jawab';

    protected static ?string $pluralModelLabel = 'FAQ';

    protected static ?string $recordTitleAttribute = 'question';

    public static function form(Schema $schema): Schema
    {
        return $schema->components([
            TextInput::make('question')->label('Pertanyaan')->required()->maxLength(500),
            Textarea::make('answer')->label('Jawaban')->rows(4)->required()->maxLength(3000),
            TextInput::make('tag')->label('Kata kunci')->maxLength(50),
        ]);
    }

    public static function table(Table $table): Table
    {
        $table
            ->columns([
                TextColumn::make('question')->label('Pertanyaan')->searchable()->wrap(),
                TextColumn::make('tag')->label('Kata kunci')->badge()->placeholder('-'),
            ])
            ->defaultSort('sort_order')
            ->reorderable('sort_order');

        return static::withCrudActions($table);
    }

    public static function getPages(): array
    {
        return [
            'index' => ManageFaqs::route('/'),
        ];
    }
}
