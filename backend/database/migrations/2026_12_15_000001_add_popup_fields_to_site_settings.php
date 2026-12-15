<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Memakai TEXT: baris tabel ini sudah mendekati batas ukuran baris MySQL.
        Schema::table('site_settings', function (Blueprint $table) {
            $table->boolean('popup_enabled')->default(true);
            $table->text('popup_text')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('site_settings', function (Blueprint $table) {
            $table->dropColumn(['popup_enabled', 'popup_text']);
        });
    }
};
