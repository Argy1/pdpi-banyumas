<?php

namespace App\Http\Controllers\Api;

use App\Enums\ContactTopic;
use App\Enums\MessageStatus;
use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ContactController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        // Kolom tersembunyi yang hanya diisi robot. Dibalas seolah berhasil agar tidak dicoba ulang.
        if (filled($request->input('website'))) {
            return response()->json(['sent' => true], 201);
        }

        $data = $request->validate([
            'topic' => ['required', Rule::enum(ContactTopic::class)],
            'name' => ['required', 'string', 'min:3', 'max:150'],
            'email' => ['required', 'string', 'email', 'max:255'],
            'message' => ['required', 'string', 'min:10', 'max:3000'],
        ], [], [
            'topic' => 'topik',
            'name' => 'nama',
            'email' => 'email',
            'message' => 'pesan',
        ]);

        ContactMessage::query()->create([...$data, 'status' => MessageStatus::Unread]);

        return response()->json(['sent' => true], 201);
    }
}
