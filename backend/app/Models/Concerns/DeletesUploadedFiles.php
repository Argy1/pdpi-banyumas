<?php

namespace App\Models\Concerns;

use Closure;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

/**
 * Menghapus file unggahan yang sudah tidak dipakai, supaya dokumen atau foto yang
 * dihapus admin benar-benar hilang dari server.
 */
trait DeletesUploadedFiles
{
    /**
     * Kolom berisi lokasi file dan disk tempatnya. Untuk daftar di kolom JSON
     * pakai bentuk "kolom.*.kunci".
     *
     * @return array<string, string>
     */
    abstract protected function uploadedFiles(): array;

    protected static function bootDeletesUploadedFiles(): void
    {
        static::updated(function (self $model): void {
            $old = $model->fileReferences(fn (string $column) => $model->getOriginal($column));
            $new = $model->fileReferences(fn (string $column) => $model->getAttribute($column));

            static::deleteFiles(array_diff_key($old, $new));
        });

        static::deleted(function (self $model): void {
            static::deleteFiles($model->fileReferences(fn (string $column) => $model->getAttribute($column)));
        });
    }

    /**
     * @param  Closure(string): mixed  $value
     * @return array<string, array{disk: string, path: string}>
     */
    private function fileReferences(Closure $value): array
    {
        $references = [];

        foreach ($this->uploadedFiles() as $column => $disk) {
            [$name, $key] = array_pad(explode('.*.', $column, 2), 2, null);
            $paths = $key === null ? Arr::wrap($value($name)) : Arr::pluck(Arr::wrap($value($name)), $key);

            foreach (array_filter($paths) as $path) {
                $references["{$disk}:{$path}"] = ['disk' => $disk, 'path' => $path];
            }
        }

        return $references;
    }

    /**
     * @param  array<string, array{disk: string, path: string}>  $references
     */
    private static function deleteFiles(array $references): void
    {
        foreach ($references as ['disk' => $disk, 'path' => $path]) {
            // Baru dihapus setelah perubahan database benar-benar tersimpan.
            DB::afterCommit(fn () => Storage::disk($disk)->delete($path));
        }
    }
}
