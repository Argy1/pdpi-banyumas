<?php

namespace App\Filament\Resources\ContactMessages;

use App\Enums\ContactTopic;
use App\Enums\MessageStatus;
use App\Filament\Resources\ContactMessages\Pages\ManageContactMessages;
use App\Models\ContactMessage;
use BackedEnum;
use Filament\Actions\Action;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\ViewAction;
use Filament\Infolists\Components\TextEntry;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\HtmlString;

/** Pesan dari formulir kontak: hanya bisa dibaca, ditandai selesai, dan dihapus. */
class ContactMessageResource extends Resource
{
    protected static ?string $model = ContactMessage::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedEnvelope;

    protected static ?int $navigationSort = 1;

    protected static ?string $modelLabel = 'pesan';

    protected static ?string $pluralModelLabel = 'Pesan Masuk';

    protected static ?string $recordTitleAttribute = 'name';

    public static function canCreate(): bool
    {
        return false;
    }

    public static function canEdit(Model $record): bool
    {
        return false;
    }

    public static function getNavigationBadge(): ?string
    {
        $unread = ContactMessage::query()->where('status', MessageStatus::Unread)->count();

        return $unread > 0 ? (string) $unread : null;
    }

    public static function infolist(Schema $schema): Schema
    {
        return $schema->columns(2)->components([
            TextEntry::make('name')->label('Nama'),
            TextEntry::make('email')->label('Email')->url(fn (ContactMessage $record): string => 'mailto:'.rawurlencode($record->email)),
            TextEntry::make('topic')->label('Topik')->badge(),
            TextEntry::make('created_at')->label('Diterima')->dateTime('d M Y H:i'),
            // Isi pesan datang dari pengunjung: di-escape dulu, baru ganti barisnya dipertahankan.
            TextEntry::make('message')
                ->label('Pesan')
                ->columnSpanFull()
                ->formatStateUsing(fn (string $state): HtmlString => new HtmlString(nl2br(e($state)))),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('created_at')->label('Diterima')->dateTime('d M Y H:i')->sortable(),
                TextColumn::make('name')->label('Nama')->searchable(),
                TextColumn::make('topic')->label('Topik')->badge(),
                TextColumn::make('message')->label('Pesan')->limit(60)->searchable(),
                TextColumn::make('status')
                    ->label('Status')
                    ->badge()
                    ->color(fn (MessageStatus $state): string => match ($state) {
                        MessageStatus::Unread => 'danger',
                        MessageStatus::Read => 'warning',
                        MessageStatus::Resolved => 'success',
                    }),
            ])
            ->defaultSort('created_at', 'desc')
            ->filters([
                SelectFilter::make('status')->label('Status')->options(MessageStatus::class),
                SelectFilter::make('topic')->label('Topik')->options(ContactTopic::class),
            ])
            ->recordActions([
                ViewAction::make()->beforeFormFilled(fn (ContactMessage $record) => $record->markAsRead()),
                Action::make('resolve')
                    ->label('Tandai selesai')
                    ->icon(Heroicon::OutlinedCheck)
                    ->visible(fn (ContactMessage $record): bool => $record->status !== MessageStatus::Resolved)
                    ->action(fn (ContactMessage $record) => $record->markAsResolved()),
                DeleteAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => ManageContactMessages::route('/'),
        ];
    }
}
