<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Slider beranda kini diambil dari Agenda dan Berita. Tabel menu yang dihapus
 * (slides, stats, partners, faqs, roadmap_items) sengaja dibiarkan, supaya isinya
 * masih bisa dikembalikan.
 */
return new class extends Migration
{
    public function up(): void
    {
        foreach (['events' => 'poster_path', 'news' => 'cover_path'] as $table => $image) {
            Schema::table($table, function (Blueprint $blueprint) use ($table, $image): void {
                // Baris yang sudah ada tidak mendadak muncul di slider.
                $blueprint->boolean('show_in_slider')->default(false);
                $blueprint->boolean('show_title')->default(true);
                // Poster agenda umumnya bertulisan, jadi bawaannya tampil utuh.
                $blueprint->boolean('show_whole')->default($table === 'events');
                $blueprint->string('mobile_image_path')->nullable()->after($image);
            });
        }
    }

    public function down(): void
    {
        foreach (['events', 'news'] as $table) {
            Schema::table($table, function (Blueprint $blueprint): void {
                $blueprint->dropColumn(['show_in_slider', 'show_title', 'show_whole', 'mobile_image_path']);
            });
        }
    }
};
