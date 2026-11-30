<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('milestones', function (Blueprint $table) {
            $table->id();
            $table->unsignedSmallInteger('year');
            $table->text('description');
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('management_periods', function (Blueprint $table) {
            $table->id();
            $table->string('label', 50);
            $table->unsignedSmallInteger('start_year');
            $table->unsignedSmallInteger('end_year');
            $table->string('decree_number')->nullable()->unique();
            $table->string('decree_issuer')->nullable();
            $table->date('decree_date')->nullable();
            $table->string('decree_path')->nullable();
            // SK memuat tanda tangan dan nomor anggota, jadi tertutup sampai diizinkan.
            $table->boolean('decree_is_public')->default(false);
            $table->boolean('is_active')->default(false)->index();
            $table->timestamps();
        });

        Schema::create('management_members', function (Blueprint $table) {
            $table->id();
            $table->foreignId('management_period_id')->constrained()->cascadeOnDelete();
            $table->string('name');
            $table->string('position', 100);
            $table->string('division');
            $table->string('photo_path')->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('young_members', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('undergraduate_school')->nullable();
            $table->date('ppds_started_on')->nullable();
            $table->string('photo_path')->nullable();
            $table->boolean('is_published')->default(false)->index();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('young_members');
        Schema::dropIfExists('management_members');
        Schema::dropIfExists('management_periods');
        Schema::dropIfExists('milestones');
    }
};
