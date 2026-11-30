<?php

namespace App\Filament\Resources\ManagementPeriods\Pages;

use App\Filament\Resources\ManagementPeriods\ManagementPeriodResource;
use Filament\Resources\Pages\CreateRecord;

class CreateManagementPeriod extends CreateRecord
{
    protected static string $resource = ManagementPeriodResource::class;

    protected function getRedirectUrl(): string
    {
        return static::getResource()::getUrl('index');
    }
}
