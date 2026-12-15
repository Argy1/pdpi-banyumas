<?php

namespace Tests\Feature;

use App\Models\ManagementMember;
use App\Models\ManagementPeriod;
use App\Models\SiteSetting;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Testing\PendingCommand;
use Tests\TestCase;

class ImportBranchDataTest extends TestCase
{
    use RefreshDatabase;

    private function import(array $options = []): PendingCommand
    {
        return $this->artisan('cabang:impor', ['file' => database_path('data/cabang.example.json'), ...$options]);
    }

    private function importContents(array $data): PendingCommand
    {
        $path = tempnam(sys_get_temp_dir(), 'cabang');
        file_put_contents($path, json_encode($data));
        $this->beforeApplicationDestroyed(fn () => @unlink($path));

        return $this->artisan('cabang:impor', ['file' => $path]);
    }

    public function test_memasukkan_pengaturan_dan_kepengurusan(): void
    {
        $this->seed(DatabaseSeeder::class);

        $this->import()->assertSuccessful()->run();

        $settings = SiteSetting::current();
        $this->assertSame('PDPI Cabang Contoh', $settings->name);
        $this->assertSame('sekretariat@example.test', $settings->email);
        $this->assertFalse($settings->show_contact_person);

        $period = ManagementPeriod::query()->active()->sole();
        $this->assertSame(['dr. Contoh Satu', 'dr. Contoh Dua', 'dr. Contoh Satu'], $period->members->pluck('name')->all());
        $this->assertSame(2, $period->uniqueMemberCount());
    }

    public function test_impor_ulang_tidak_menggandakan_atau_menimpa_perubahan_admin(): void
    {
        $this->import()->run();
        SiteSetting::current()->update(['email' => 'diubah@example.test']);

        $this->import()->assertSuccessful()->run();

        $this->assertSame('diubah@example.test', SiteSetting::current()->email);
        $this->assertSame(1, ManagementPeriod::query()->count());
        $this->assertSame(3, ManagementMember::query()->count());
        $this->assertDatabaseCount('site_settings', 1);
    }

    public function test_opsi_timpa_mengganti_data_yang_ada(): void
    {
        $this->import()->run();
        SiteSetting::current()->update(['email' => 'diubah@example.test']);
        ManagementMember::query()->first()->update(['name' => 'Nama Diubah']);

        $this->import(['--timpa' => true])->assertSuccessful()->run();

        $this->assertSame('sekretariat@example.test', SiteSetting::current()->email);
        $this->assertDatabaseMissing('management_members', ['name' => 'Nama Diubah']);
        $this->assertSame(3, ManagementMember::query()->count());
    }

    public function test_impor_biasa_tidak_pernah_membuka_nomor_narahubung(): void
    {
        SiteSetting::current();

        $this->importContents(['settings' => ['show_contact_person' => true]])->assertSuccessful()->run();

        $this->assertFalse(SiteSetting::current()->show_contact_person);
    }

    public function test_menolak_seluruh_file_bila_ada_kolom_salah_ketik(): void
    {
        $this->importContents(['settings' => ['name' => 'Apa Saja', 'emial' => 'x@example.test']])
            ->expectsOutput('Kolom tidak dikenal: settings.emial')
            ->assertFailed()
            ->run();

        $this->assertDatabaseCount('site_settings', 0);
    }

    public function test_menolak_pengurus_tanpa_nama(): void
    {
        $this->importContents([
            'management_periods' => [[
                'label' => '2030-2033', 'start_year' => 2030, 'end_year' => 2033, 'decree_number' => 'X',
                'members' => [['position' => 'Ketua', 'division' => 'Inti']],
            ]],
        ])->assertFailed()->run();

        $this->assertDatabaseCount('management_periods', 0);
    }

    /** @return array<string, mixed> */
    private function periodWithDecree(?string $file): array
    {
        return ['management_periods' => [[
            'label' => '2030-2033', 'start_year' => 2030, 'end_year' => 2033, 'decree_number' => 'X', 'decree_file' => $file,
            'members' => [['name' => 'dr. A', 'position' => 'Ketua', 'division' => 'Inti']],
        ]]];
    }

    private function temporaryFile(string $contents): string
    {
        $path = tempnam(sys_get_temp_dir(), 'sk').'.pdf';
        file_put_contents($path, $contents);
        $this->beforeApplicationDestroyed(fn () => @unlink($path));

        return $path;
    }

    public function test_file_sk_disalin_ke_penyimpanan_tertutup(): void
    {
        Storage::fake('local');
        // Nama relatif dicari di folder file JSON.
        $file = $this->temporaryFile('%PDF-1.4 isi');

        $this->importContents($this->periodWithDecree(basename($file)))->assertSuccessful()->run();

        $period = ManagementPeriod::query()->sole();
        $this->assertStringStartsWith('decrees/', $period->decree_path);
        $this->assertSame('%PDF-1.4 isi', Storage::disk('local')->get($period->decree_path));
        $this->assertFalse($period->decree_is_public);
    }

    public function test_impor_ulang_hanya_melengkapi_file_sk_yang_belum_ada(): void
    {
        Storage::fake('local');
        $this->importContents($this->periodWithDecree(null))->run();
        ManagementMember::query()->first()->update(['name' => 'Nama Diubah']);

        $this->importContents($this->periodWithDecree($this->temporaryFile('%PDF-1.4 pertama')))->assertSuccessful()->run();
        $path = ManagementPeriod::query()->sole()->decree_path;

        $this->importContents($this->periodWithDecree($this->temporaryFile('%PDF-1.4 kedua')))->run();

        $this->assertNotNull($path);
        $this->assertSame($path, ManagementPeriod::query()->sole()->decree_path);
        $this->assertCount(1, Storage::disk('local')->files('decrees'));
        $this->assertDatabaseHas('management_members', ['name' => 'Nama Diubah']);
    }

    public function test_menolak_file_sk_yang_hilang_atau_bukan_pdf(): void
    {
        Storage::fake('local');

        foreach (['tidak-ada.pdf', $this->temporaryFile('bukan pdf')] as $file) {
            $this->importContents($this->periodWithDecree($file))->assertFailed()->run();
        }

        $this->assertDatabaseCount('management_periods', 0);
        $this->assertSame([], Storage::disk('local')->allFiles());
    }

    public function test_foto_pengurus_disalin_dan_impor_ulang_hanya_melengkapi(): void
    {
        Storage::fake('public');
        $photo = tempnam(sys_get_temp_dir(), 'foto').'.png';
        file_put_contents($photo, UploadedFile::fake()->image('a.png', 40, 40)->getContent());
        $this->beforeApplicationDestroyed(fn () => @unlink($photo));
        $data = json_decode((string) file_get_contents(database_path('data/cabang.example.json')), true);

        // Impor pertama tanpa foto, lalu diulang dengan foto untuk satu orang.
        $this->importContents($data)->assertSuccessful()->run();
        $data['management_periods'][0]['members'][0]['photo_file'] = $photo;
        $this->importContents($data)->assertSuccessful()->run();

        $members = ManagementMember::query()->orderBy('sort_order')->get();
        $this->assertNotNull($members[0]->photo_path);
        $this->assertNull($members[1]->photo_path);
        Storage::disk('public')->assertExists($members[0]->photo_path);

        // --timpa mengganti pengurus dan membuang foto lama.
        $old = $members[0]->photo_path;
        $path = tempnam(sys_get_temp_dir(), 'cabang');
        file_put_contents($path, json_encode($data));
        $this->beforeApplicationDestroyed(fn () => @unlink($path));
        $this->artisan('cabang:impor', ['file' => $path, '--timpa' => true])->assertSuccessful()->run();

        Storage::disk('public')->assertMissing($old);
        Storage::disk('public')->assertExists(ManagementMember::query()->orderBy('sort_order')->first()->photo_path);
    }

    public function test_menolak_foto_yang_bukan_gambar(): void
    {
        $data = json_decode((string) file_get_contents(database_path('data/cabang.example.json')), true);
        $data['management_periods'][0]['members'][0]['photo_file'] = database_path('data/cabang.example.json');

        $this->importContents($data)->assertFailed()->run();

        $this->assertSame(0, ManagementMember::query()->count());
    }

    public function test_memberi_tahu_bila_file_tidak_ada(): void
    {
        $this->artisan('cabang:impor', ['file' => 'tidak-ada.json'])
            ->expectsOutput('File data tidak ditemukan: tidak-ada.json')
            ->assertFailed();
    }
}
