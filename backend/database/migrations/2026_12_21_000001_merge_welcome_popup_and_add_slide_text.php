<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Tulisan di atas gambar slider.
        Schema::table('slides', function (Blueprint $table) {
            $table->string('subtitle', 200)->nullable()->after('title');
            $table->string('button_label', 40)->nullable()->after('link_url');
            $table->boolean('show_title')->default(true)->after('show_whole');
        });

        // Satu menu popup: pengumuman bergambar atau sambutan ketua (foto diambil dari tab Ketua).
        Schema::table('popups', function (Blueprint $table) {
            $table->string('layout', 20)->default('gambar')->after('id');
            $table->string('image_path')->nullable()->change();
        });

        // Sambutan yang sudah diisi di tab Ketua pindah menjadi popup pertama.
        $settings = DB::table('site_settings')->first();

        if ($settings && filled($settings->popup_text ?? null)) {
            DB::table('popups')->increment('sort_order');
            DB::table('popups')->insert([
                'layout' => 'sambutan',
                'image_path' => null,
                'title' => $settings->chairman_greeting_title ?: null,
                'text' => mb_substr($settings->popup_text, 0, 500),
                'is_published' => (bool) $settings->popup_enabled,
                'sort_order' => 0,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }

    public function down(): void
    {
        DB::table('popups')->where('layout', 'sambutan')->delete();

        Schema::table('popups', function (Blueprint $table) {
            $table->dropColumn('layout');
            $table->string('image_path')->nullable(false)->change();
        });

        Schema::table('slides', function (Blueprint $table) {
            $table->dropColumn(['subtitle', 'button_label', 'show_title']);
        });
    }
};
