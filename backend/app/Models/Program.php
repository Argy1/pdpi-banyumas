<?php

namespace App\Models;

use App\Enums\ProgramPillar;
use App\Enums\ProgramStatus;
use App\Models\Concerns\Publishable;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['title', 'pillar', 'status', 'output', 'outcome', 'beneficiary', 'is_published', 'sort_order'])]
class Program extends Model
{
    use Publishable;

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'pillar' => ProgramPillar::class,
            'status' => ProgramStatus::class,
            'is_published' => 'boolean',
            'sort_order' => 'integer',
        ];
    }
}
