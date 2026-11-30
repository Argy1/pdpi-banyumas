<?php

namespace App\Models;

use App\Enums\ContactTopic;
use App\Enums\MessageStatus;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['topic', 'name', 'email', 'message', 'status', 'resolved_at'])]
class ContactMessage extends Model
{
    /** Pesan yang sudah selesai tidak kembali menjadi "dibaca". */
    public function markAsRead(): void
    {
        if ($this->status === MessageStatus::Unread) {
            $this->update(['status' => MessageStatus::Read]);
        }
    }

    public function markAsResolved(): void
    {
        $this->update(['status' => MessageStatus::Resolved, 'resolved_at' => now()]);
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'topic' => ContactTopic::class,
            'status' => MessageStatus::class,
            'resolved_at' => 'datetime',
        ];
    }
}
