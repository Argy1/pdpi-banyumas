<?php

namespace Tests\Feature;

use App\Enums\EventCategory;
use App\Enums\EventFormat;
use App\Enums\NewsCategory;
use App\Enums\RegistrationStatus;
use App\Models\Event;
use App\Models\ManagementPeriod;
use App\Models\News;
use App\Models\SiteSetting;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ContentModelTest extends TestCase
{
    use RefreshDatabase;

    private function news(array $attributes = []): News
    {
        return News::query()->create([
            'title' => 'Judul Berita', 'category' => NewsCategory::Activity, 'body' => 'Isi', ...$attributes,
        ]);
    }

    private function event(array $attributes = []): Event
    {
        return Event::query()->create([
            'title' => 'Acara', 'category' => EventCategory::Scientific, 'format' => EventFormat::Offline,
            'starts_at' => now()->addWeek(), 'registration_status' => RegistrationStatus::Open, ...$attributes,
        ]);
    }

    public function test_slug_unik_dan_tetap_saat_judul_diubah(): void
    {
        $first = $this->news();
        $second = $this->news();

        $second->update(['title' => 'Judul Baru']);

        $this->assertSame('judul-berita', $first->slug);
        $this->assertSame('judul-berita-2', $second->fresh()->slug);
    }

    public function test_draf_dan_berita_terjadwal_tidak_tampil(): void
    {
        $this->news(['title' => 'Draf']);
        $this->news(['title' => 'Terjadwal', 'published_at' => now()->addDay()]);
        $this->news(['title' => 'Terbit', 'published_at' => now()->subMinute()]);

        $this->assertSame(['Terbit'], News::query()->published()->pluck('title')->all());
    }

    public function test_acara_lewat_tidak_dianggap_mendatang_dan_pendaftarannya_tertutup(): void
    {
        $past = $this->event(['title' => 'Lewat', 'starts_at' => now()->subWeek()]);
        $running = $this->event(['title' => 'Berlangsung', 'starts_at' => now()->subDay(), 'ends_at' => now()->addDay()]);
        $this->event(['title' => 'Hari ini', 'starts_at' => today()]);

        $this->assertEqualsCanonicalizing(['Berlangsung', 'Hari ini'], Event::query()->upcoming()->pluck('title')->all());
        $this->assertSame(RegistrationStatus::Closed, $past->effectiveRegistrationStatus());
        $this->assertSame(RegistrationStatus::Open, $running->effectiveRegistrationStatus());
    }

    public function test_hanya_satu_masa_bakti_yang_aktif(): void
    {
        $old = ManagementPeriod::query()->create(['label' => 'A', 'start_year' => 2023, 'end_year' => 2026, 'is_active' => true]);
        $new = ManagementPeriod::query()->create(['label' => 'B', 'start_year' => 2026, 'end_year' => 2029, 'is_active' => true]);

        $this->assertFalse($old->fresh()->is_active);
        $this->assertTrue($new->fresh()->is_active);
    }

    public function test_pengaturan_selalu_satu_baris_dan_tertutup_secara_bawaan(): void
    {
        $first = SiteSetting::current();
        $second = SiteSetting::current();

        $this->assertTrue($first->is($second));
        $this->assertSame('PDPI Cabang Banyumas', $first->name);
        $this->assertFalse($first->show_contact_person);
    }

    public function test_data_awal_tidak_membuat_akun_dan_tidak_menimpa_perubahan(): void
    {
        $this->seed(DatabaseSeeder::class);
        SiteSetting::current()->update(['vision' => 'Visi yang diubah']);

        $this->seed(DatabaseSeeder::class);

        $this->assertDatabaseCount('users', 0);
        $this->assertSame('Visi yang diubah', SiteSetting::current()->vision);
        $this->assertCount(5, SiteSetting::current()->mission);
    }
}
