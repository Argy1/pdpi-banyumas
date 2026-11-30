<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Satu baris saja: identitas dan isi tetap milik cabang.
        Schema::create('site_settings', function (Blueprint $table) {
            $table->id();

            $table->string('name');
            $table->string('short_name')->nullable();
            $table->string('english_name')->nullable();
            $table->string('tagline')->nullable();
            $table->unsignedSmallInteger('founded_year')->nullable();
            $table->text('coverage_area')->nullable();

            $table->text('address')->nullable();
            $table->string('postal_code', 10)->nullable();
            $table->string('maps_url', 2048)->nullable();
            $table->string('email')->nullable();
            $table->string('phone', 30)->nullable();
            $table->string('whatsapp', 30)->nullable();
            $table->string('contact_person_name')->nullable();
            $table->string('contact_person_phone', 30)->nullable();
            // Nomor perorangan hanya tampil bila sudah diizinkan.
            $table->boolean('show_contact_person')->default(false);
            $table->string('service_hours')->nullable();

            $table->string('instagram_url', 2048)->nullable();
            $table->string('facebook_url', 2048)->nullable();
            $table->string('youtube_url', 2048)->nullable();
            $table->string('x_url', 2048)->nullable();
            $table->string('membership_url', 2048)->nullable();

            $table->string('logo_path')->nullable();
            $table->string('hero_image_path')->nullable();
            $table->json('hero_cards')->nullable();

            $table->string('chairman_name')->nullable();
            $table->string('chairman_photo_path')->nullable();
            $table->string('chairman_greeting_title')->nullable();
            $table->text('chairman_greeting')->nullable();
            $table->text('chairman_quote')->nullable();

            $table->text('history')->nullable();
            $table->text('vision')->nullable();
            $table->json('mission')->nullable();

            $table->string('mars_audio_path')->nullable();
            $table->string('mars_score_path')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('site_settings');
    }
};
