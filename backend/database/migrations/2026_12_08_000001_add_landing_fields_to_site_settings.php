<?php

use App\Models\SiteSetting;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Memakai TEXT: baris tabel ini sudah mendekati batas ukuran baris MySQL.
        Schema::table('site_settings', function (Blueprint $table) {
            $table->text('hero_title')->nullable();
            $table->text('hero_subtitle')->nullable();
            $table->text('hero_credit')->nullable();
            $table->text('directory_url')->nullable();
        });

        DB::table('site_settings')->update(['directory_url' => SiteSetting::DEFAULT_DIRECTORY_URL]);
    }

    public function down(): void
    {
        Schema::table('site_settings', function (Blueprint $table) {
            $table->dropColumn(['hero_title', 'hero_subtitle', 'hero_credit', 'directory_url']);
        });
    }
};
