<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Gambar layar pertama beranda, digeser bergantian.
        Schema::create('slides', function (Blueprint $table) {
            $table->id();
            $table->string('title', 150);
            $table->string('image_path');
            $table->string('mobile_image_path')->nullable();
            $table->string('link_url', 2048)->nullable();
            $table->boolean('show_whole')->default(false);
            $table->boolean('is_published')->default(false)->index();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        // Halaman popup tambahan, tampil sesudah sambutan ketua.
        Schema::create('popups', function (Blueprint $table) {
            $table->id();
            $table->string('image_path');
            $table->string('title', 150)->nullable();
            $table->string('text', 500)->nullable();
            $table->string('button_label', 40)->nullable();
            $table->string('button_url', 2048)->nullable();
            $table->date('ends_on')->nullable();
            $table->boolean('is_published')->default(false)->index();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('popups');
        Schema::dropIfExists('slides');
    }
};
