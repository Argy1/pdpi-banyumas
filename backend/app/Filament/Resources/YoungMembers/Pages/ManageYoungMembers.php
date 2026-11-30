<?php

namespace App\Filament\Resources\YoungMembers\Pages;

use App\Filament\Resources\YoungMembers\YoungMemberResource;
use Filament\Actions\CreateAction;
use Filament\Resources\Pages\ManageRecords;

class ManageYoungMembers extends ManageRecords
{
    protected static string $resource = YoungMemberResource::class;

    protected function getHeaderActions(): array
    {
        return [
            CreateAction::make(),
        ];
    }
}
