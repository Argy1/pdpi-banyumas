<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * Satu entri galeri kini berupa album: daftar foto (urutan sama dengan urutan tampil),
 * foto pertama menjadi sampul. Foto tunggal lama dipindahkan menjadi album berisi satu foto.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('galleries', function (Blueprint $table) {
            $table->json('photos')->nullable();
        });

        DB::table('galleries')->orderBy('id')->each(function (object $gallery): void {
            DB::table('galleries')->where('id', $gallery->id)->update(['photos' => json_encode([$gallery->image_path])]);
        });

        Schema::table('galleries', function (Blueprint $table) {
            $table->dropColumn('image_path');
        });
    }

    public function down(): void
    {
        Schema::table('galleries', function (Blueprint $table) {
            $table->string('image_path')->default('');
        });

        DB::table('galleries')->orderBy('id')->each(function (object $gallery): void {
            $photos = json_decode($gallery->photos ?? '[]', true) ?: [];

            DB::table('galleries')->where('id', $gallery->id)->update(['image_path' => (string) (array_values($photos)[0] ?? '')]);
        });

        Schema::table('galleries', function (Blueprint $table) {
            $table->dropColumn('photos');
        });
    }
};
