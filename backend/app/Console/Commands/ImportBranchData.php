<?php

namespace App\Console\Commands;

use App\Filament\Support\Uploads;
use App\Models\ManagementMember;
use App\Models\ManagementPeriod;
use App\Models\SiteSetting;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Http\File;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use RuntimeException;

#[Signature('cabang:impor
    {file? : File JSON data cabang (bawaan: config cabang.data_file)}
    {--timpa : Ganti data yang sudah ada, termasuk yang diubah lewat panel admin}')]
#[Description('Memasukkan identitas, kontak, dan kepengurusan cabang dari file lokal')]
class ImportBranchData extends Command
{
    public function handle(): int
    {
        $path = (string) ($this->argument('file') ?: config('cabang.data_file'));

        if (! is_file($path)) {
            $this->error("File data tidak ditemukan: {$path}");

            return self::FAILURE;
        }

        $data = json_decode((string) file_get_contents($path), true);

        if (! is_array($data)) {
            $this->error('Isi file bukan JSON yang valid.');

            return self::FAILURE;
        }

        $data = $this->resolveFiles($data, dirname($path));

        if ($errors = $this->problems($data)) {
            foreach ($errors as $error) {
                $this->error($error);
            }

            return self::FAILURE;
        }

        $overwrite = (bool) $this->option('timpa');

        DB::transaction(function () use ($data, $overwrite): void {
            $this->importSettings($data['settings'] ?? [], $overwrite);

            foreach ($data['management_periods'] ?? [] as $period) {
                $this->importPeriod($period, $overwrite);
            }
        });

        return self::SUCCESS;
    }

    /**
     * Menolak seluruh file bila ada yang keliru, termasuk nama kolom yang salah ketik.
     *
     * @param  array<mixed>  $data
     * @return list<string>
     */
    private function problems(array $data): array
    {
        $validator = Validator::make($data, [
            'settings' => ['sometimes', 'array'],
            'settings.name' => ['sometimes', 'required', 'string'],
            'settings.email' => ['sometimes', 'nullable', 'email'],
            'settings.show_contact_person' => ['sometimes', 'boolean'],
            'management_periods' => ['sometimes', 'array'],
            'management_periods.*.label' => ['required', 'string'],
            'management_periods.*.start_year' => ['required', 'integer'],
            'management_periods.*.end_year' => ['required', 'integer'],
            'management_periods.*.decree_number' => ['required', 'string', 'distinct'],
            'management_periods.*.decree_date' => ['sometimes', 'nullable', 'date_format:Y-m-d'],
            'management_periods.*.decree_is_public' => ['sometimes', 'boolean'],
            'management_periods.*.is_active' => ['sometimes', 'boolean'],
            'management_periods.*.decree_file' => ['sometimes', 'nullable', 'string'],
            'management_periods.*.members' => ['required', 'array', 'min:1'],
            'management_periods.*.members.*.name' => ['required', 'string'],
            'management_periods.*.members.*.position' => ['required', 'string'],
            'management_periods.*.members.*.division' => ['required', 'string'],
            'management_periods.*.members.*.photo_file' => ['sometimes', 'nullable', 'string'],
        ]);

        if ($validator->fails()) {
            return $validator->errors()->all();
        }

        $periodKeys = [...(new ManagementPeriod)->getFillable(), 'members', 'decree_file'];
        $memberKeys = ['name', 'position', 'division', 'photo_file'];
        $unknown = [
            ...$this->unknownKeys($data, ['settings', 'management_periods'], ''),
            ...$this->unknownKeys($data['settings'] ?? [], (new SiteSetting)->getFillable(), 'settings.'),
        ];

        foreach ($data['management_periods'] ?? [] as $i => $period) {
            array_push($unknown, ...$this->unknownKeys($period, $periodKeys, "management_periods.{$i}."));

            foreach ($period['members'] as $j => $member) {
                array_push($unknown, ...$this->unknownKeys($member, $memberKeys, "management_periods.{$i}.members.{$j}."));
            }
        }

        return [...$unknown, ...$this->fileProblems($data)];
    }

    /**
     * Lokasi file dalam JSON boleh ditulis relatif terhadap folder file JSON itu.
     *
     * @param  array<mixed>  $data
     * @return array<mixed>
     */
    private function resolveFiles(array $data, string $directory): array
    {
        if (! is_array($data['management_periods'] ?? null)) {
            return $data;
        }

        $resolve = fn (mixed $file): mixed => is_string($file) && $file !== '' && ! preg_match('#^([A-Za-z]:)?[\\\\/]#', $file)
            ? $directory.DIRECTORY_SEPARATOR.$file
            : $file;

        foreach ($data['management_periods'] as $i => $period) {
            if (isset($period['decree_file'])) {
                $data['management_periods'][$i]['decree_file'] = $resolve($period['decree_file']);
            }

            foreach (is_array($period['members'] ?? null) ? $period['members'] : [] as $j => $member) {
                if (isset($member['photo_file'])) {
                    $data['management_periods'][$i]['members'][$j]['photo_file'] = $resolve($member['photo_file']);
                }
            }
        }

        return $data;
    }

    /**
     * @param  array<mixed>  $data
     * @return list<string>
     */
    private function fileProblems(array $data): array
    {
        $problems = [];

        foreach ($data['management_periods'] ?? [] as $period) {
            $file = $period['decree_file'] ?? null;
            $isPdf = blank($file) || (is_file($file)
                && filesize($file) <= Uploads::DOCUMENT_MAX_KB * 1024
                && file_get_contents($file, false, null, 0, 5) === '%PDF-');

            if (! $isPdf) {
                $problems[] = "File SK harus berupa PDF yang ada dan paling besar 10 MB: {$file}";
            }

            foreach ($period['members'] as $member) {
                $photo = $member['photo_file'] ?? null;
                $isImage = blank($photo) || (is_file($photo)
                    && filesize($photo) <= Uploads::IMAGE_MAX_KB * 1024
                    && in_array(@getimagesize($photo)['mime'] ?? null, ['image/jpeg', 'image/png', 'image/webp'], true));

                if (! $isImage) {
                    $problems[] = "Foto harus berupa JPG, PNG, atau WebP yang ada dan paling besar 10 MB: {$photo}";
                }
            }
        }

        return $problems;
    }

    /**
     * @param  array<mixed>  $data
     * @param  array<int, string>  $allowed
     * @return list<string>
     */
    private function unknownKeys(array $data, array $allowed, string $prefix): array
    {
        return array_values(array_map(
            fn (int|string $key): string => "Kolom tidak dikenal: {$prefix}{$key}",
            array_diff(array_keys($data), $allowed),
        ));
    }

    /**
     * Tanpa --timpa, hanya kolom yang masih kosong yang diisi.
     *
     * @param  array<string, mixed>  $values
     */
    private function importSettings(array $values, bool $overwrite): void
    {
        $settings = SiteSetting::current();

        foreach ($values as $key => $value) {
            $isEmpty = blank($settings->{$key})
                || ($key === 'name' && $settings->name === SiteSetting::DEFAULT_NAME);

            if ($overwrite || $isEmpty) {
                $settings->{$key} = $value;
            }
        }

        $changed = count($settings->getDirty());
        $settings->save();

        $this->info("Pengaturan cabang: {$changed} kolom diisi.");
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function importPeriod(array $data, bool $overwrite): void
    {
        $period = ManagementPeriod::query()->firstWhere('decree_number', $data['decree_number']);

        $decree = $data['decree_file'] ?? null;

        if ($period && ! $overwrite) {
            $this->warn("Masa bakti {$data['label']} sudah ada, dilewati (pakai --timpa untuk mengganti).");

            // File SK yang belum ada tetap boleh dilengkapi; data lain tidak disentuh.
            if (filled($decree) && blank($period->decree_path)) {
                $this->attachDecree($period, $decree);
            }

            $this->attachMissingPhotos($period, $data['members']);

            return;
        }

        $period ??= new ManagementPeriod;
        $period->fill(Arr::except($data, ['members', 'decree_file']))->save();
        // Dihapus satu per satu supaya file foto lamanya ikut terhapus.
        $period->members()->get()->each->delete();

        foreach (array_values($data['members']) as $index => $member) {
            ManagementMember::query()->create([
                ...Arr::except($member, ['photo_file']),
                'photo_path' => $this->storePhoto($member['photo_file'] ?? null),
                'management_period_id' => $period->getKey(),
                'sort_order' => $index + 1,
            ]);
        }

        $this->info("Masa bakti {$period->label}: ".count($data['members']).' pengurus dimasukkan.');

        if (filled($decree)) {
            $this->attachDecree($period, $decree);
        }
    }

    /**
     * Melengkapi foto pengurus yang belum punya, tanpa menyentuh foto yang sudah ada.
     *
     * @param  list<array<string, mixed>>  $members
     */
    private function attachMissingPhotos(ManagementPeriod $period, array $members): void
    {
        $added = 0;

        foreach ($members as $member) {
            if (blank($member['photo_file'] ?? null)) {
                continue;
            }

            $existing = $period->members()->where(Arr::only($member, ['name', 'position', 'division']))->whereNull('photo_path')->first();

            if ($existing) {
                $existing->update(['photo_path' => $this->storePhoto($member['photo_file'])]);
                $added++;
            }
        }

        if ($added) {
            $this->info("{$added} foto pengurus ditambahkan.");
        }
    }

    private function storePhoto(?string $source): ?string
    {
        if (blank($source)) {
            return null;
        }

        $path = Storage::disk('public')->putFile('management', new File($source));

        if ($path === false) {
            throw new RuntimeException("Foto gagal disalin: {$source}");
        }

        return $path;
    }

    /** Disalin ke penyimpanan tertutup. Boleh tidaknya diunduh pengunjung diatur terpisah. */
    private function attachDecree(ManagementPeriod $period, string $source): void
    {
        $path = Storage::disk('local')->putFile('decrees', new File($source));

        if ($path === false) {
            throw new RuntimeException("File SK gagal disalin: {$source}");
        }

        $period->update(['decree_path' => $path]);

        $this->info("File SK masa bakti {$period->label} disimpan di penyimpanan tertutup.");
    }
}
