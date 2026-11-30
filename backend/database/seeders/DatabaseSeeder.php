<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Sengaja tidak membuat akun apa pun. Akun admin dibuat dengan `php artisan admin:buat`.
     */
    public function run(): void
    {
        $this->call(ReferenceSeeder::class);
    }
}
