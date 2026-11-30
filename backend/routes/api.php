<?php

use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\DocumentController;
use App\Http\Controllers\Api\EventController;
use App\Http\Controllers\Api\NewsController;
use App\Http\Controllers\Api\SiteController;
use Illuminate\Support\Facades\Route;

// API publik: hanya baca, kecuali formulir kontak. Awalan /api/v1.
Route::middleware('throttle:240,1')->group(function (): void {
    Route::get('settings', [SiteController::class, 'settings']);
    Route::get('home', [SiteController::class, 'home']);
    Route::get('management', [SiteController::class, 'management']);
    Route::get('management/decree', [SiteController::class, 'decree']);
    Route::get('programs', [SiteController::class, 'programs']);
    Route::get('young-members', [SiteController::class, 'youngMembers']);
    Route::get('milestones', [SiteController::class, 'milestones']);
    Route::get('faqs', [SiteController::class, 'faqs']);
    Route::get('galleries', [SiteController::class, 'galleries']);
    Route::get('stats/{placement}', [SiteController::class, 'stats'])->whereAlpha('placement');

    Route::get('events', [EventController::class, 'index']);
    Route::get('events/{slug}', [EventController::class, 'show']);
    Route::get('news', [NewsController::class, 'index']);
    Route::get('news/{slug}', [NewsController::class, 'show']);
    Route::get('documents', [DocumentController::class, 'index']);
    Route::get('documents/{id}/download', [DocumentController::class, 'download'])->whereNumber('id');
});

// Batas terpisah dan lebih ketat untuk mengirim pesan.
Route::post('contact', [ContactController::class, 'store'])->middleware('throttle:5,1,contact');
