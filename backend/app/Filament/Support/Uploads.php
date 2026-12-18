<?php

namespace App\Filament\Support;

use App\Support\DocumentType;
use Closure;
use Filament\Forms\Components\FileUpload;
use Illuminate\Support\Str;
use Livewire\Features\SupportFileUploads\TemporaryUploadedFile;

/**
 * Aturan unggahan di satu tempat. Batas ukuran dalam kilobyte dan sengaja di bawah
 * batas unggah sementara Livewire (12 MB).
 */
class Uploads
{
    public const IMAGE_MAX_KB = 10240;

    public const DOCUMENT_MAX_KB = 10240;

    public const AUDIO_MAX_KB = 12288;

    /**
     * Foto untuk web publik. SVG ditolak karena bisa memuat skrip.
     *
     * @param  int  $maxSide  Sisi terpanjang dalam piksel. Foto yang lebih besar diperkecil
     *                        di browser sebelum diunggah, supaya web tetap ringan.
     */
    public static function image(string $name, string $directory, int $maxSide = 1600): FileUpload
    {
        return FileUpload::make($name)
            ->disk('public')
            ->directory($directory)
            ->image()
            // Sesudah image(), karena image() menerima semua jenis gambar termasuk SVG.
            ->acceptedFileTypes(['image/jpeg', 'image/png', 'image/webp'])
            ->automaticallyResizeImagesMode('contain')
            ->automaticallyResizeImagesToWidth((string) $maxSide)
            ->automaticallyUpscaleImagesWhenResizing(false)
            ->maxSize(self::IMAGE_MAX_KB)
            ->helperText('JPG, PNG, atau WebP, paling besar 10 MB. Foto besar otomatis diperkecil.');
    }

    /**
     * Beberapa foto sekaligus (album). Aturan tiap foto sama dengan image(); urutan di
     * formulir adalah urutan tampil di web dan dapat diseret.
     */
    public static function images(string $name, string $directory, int $maxSide = 1600, int $maxFiles = 40): FileUpload
    {
        return self::image($name, $directory, $maxSide)
            ->multiple()
            ->reorderable()
            ->appendFiles()
            ->maxFiles($maxFiles)
            ->panelLayout('grid')
            ->helperText("Pilih banyak foto sekaligus (paling banyak {$maxFiles}). JPG, PNG, atau WebP, paling besar 10 MB per foto; foto besar otomatis diperkecil. Seret untuk mengatur urutan; foto pertama menjadi sampul.");
    }

    /** Dokumen disimpan privat; web publik hanya boleh mengambilnya lewat aplikasi. */
    public static function privateDocument(string $name, string $directory): FileUpload
    {
        return FileUpload::make($name)
            ->disk('local')
            ->directory($directory)
            ->visibility('private')
            ->acceptedFileTypes(DocumentType::mimeTypes())
            // Jenis yang diterima di atas masih terlalu luas (misalnya ZIP), jadi isinya diperiksa.
            ->rule(static fn (): Closure => static function (string $attribute, mixed $value, Closure $fail): void {
                if ($value instanceof TemporaryUploadedFile && self::documentExtension($value) === null) {
                    $fail('File harus berupa PDF, Word, atau Excel.');
                }
            })
            // Ekstensi simpanan mengikuti isi file, bukan nama yang diberikan pengunggah.
            ->getUploadedFileNameForStorageUsing(static fn (TemporaryUploadedFile $file): string => Str::random(40).'.'.(self::documentExtension($file) ?? 'bin'))
            ->maxSize(self::DOCUMENT_MAX_KB)
            ->downloadable()
            ->helperText('PDF, Word, atau Excel, paling besar 10 MB.');
    }

    private static function documentExtension(TemporaryUploadedFile $file): ?string
    {
        return DocumentType::extension($file->getRealPath(), $file->getMimeType(), $file->getClientOriginalName());
    }

    public static function publicPdf(string $name, string $directory): FileUpload
    {
        return FileUpload::make($name)
            ->disk('public')
            ->directory($directory)
            ->acceptedFileTypes(['application/pdf'])
            ->maxSize(self::DOCUMENT_MAX_KB)
            ->downloadable()
            ->helperText('PDF, paling besar 10 MB.');
    }

    public static function audio(string $name, string $directory): FileUpload
    {
        return FileUpload::make($name)
            ->disk('public')
            ->directory($directory)
            ->acceptedFileTypes(['audio/mpeg', 'audio/mp3'])
            ->maxSize(self::AUDIO_MAX_KB)
            ->downloadable()
            ->helperText('MP3, paling besar 12 MB.');
    }
}
