<?php

namespace App\Filament\Resources;

use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Resources\Resource;
use Filament\Tables\Table;

/** Dasar menu konten: tiap baris bisa diubah dan dihapus, juga dihapus sekaligus. */
abstract class ContentResource extends Resource
{
    /**
     * @param  array<mixed>  $extraRecordActions
     */
    protected static function withCrudActions(Table $table, array $extraRecordActions = []): Table
    {
        return $table
            ->recordActions([
                ...$extraRecordActions,
                EditAction::make(),
                DeleteAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ]);
    }
}
