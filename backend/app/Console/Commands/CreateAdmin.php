<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password;

#[Signature('admin:buat')]
#[Description('Membuat atau memperbarui satu-satunya akun admin')]
class CreateAdmin extends Command
{
    public const MIN_PASSWORD = 12;

    public function handle(): int
    {
        // Password sengaja tidak bisa diberikan lewat argumen agar tidak tercatat di riwayat terminal.
        if (! $this->input->isInteractive()) {
            $this->error('Jalankan perintah ini langsung di terminal, tanpa --no-interaction.');

            return self::FAILURE;
        }

        $admin = User::query()->orderBy('id')->first();

        if ($admin && ! $this->confirm("Akun admin sudah ada ({$admin->email}). Perbarui akun ini?", false)) {
            $this->info('Tidak ada yang diubah.');

            return self::SUCCESS;
        }

        $input = [
            'name' => $this->ask('Nama admin', $admin?->name),
            'email' => $this->ask('Email admin', $admin?->email),
            'password' => $this->secret('Password (minimal '.self::MIN_PASSWORD.' karakter)'),
            'password_confirmation' => $this->secret('Ulangi password'),
        ];

        $validator = Validator::make($input, [
            'name' => ['required', 'string', 'max:150'],
            'email' => ['required', 'email', 'max:255'],
            'password' => ['required', 'confirmed', Password::min(self::MIN_PASSWORD)],
        ], [
            'name.required' => 'Nama wajib diisi.',
            'email.required' => 'Email wajib diisi.',
            'email.email' => 'Format email tidak valid.',
            'password.required' => 'Password wajib diisi.',
            'password.confirmed' => 'Ulangan password tidak sama.',
            'password.min' => 'Password minimal '.self::MIN_PASSWORD.' karakter.',
        ]);

        if ($validator->fails()) {
            foreach ($validator->errors()->all() as $message) {
                $this->error($message);
            }

            return self::FAILURE;
        }

        $admin ??= new User;
        $admin->fill($validator->safe()->only(['name', 'email', 'password']));
        // Sesi "ingat saya" yang lama tidak berlaku lagi setelah password diganti.
        $admin->setRememberToken(Str::random(60));
        $admin->save();

        $this->info("Akun admin {$admin->email} tersimpan.");

        return self::SUCCESS;
    }
}
