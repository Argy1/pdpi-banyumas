<?php

namespace Tests\Feature\Admin;

use App\Filament\Pages\Dashboard;
use App\Filament\Pages\ManageSiteSettings;
use App\Models\ContactMessage;
use App\Models\Event;
use App\Models\ManagementPeriod;
use App\Models\News;
use App\Models\SiteSetting;
use App\Models\User;
use App\Support\DashboardSummary;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Livewire\Livewire;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class DashboardTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->actingAs(User::factory()->create(['name' => 'Sekretariat']));
    }

    /** @return array<string, array{int, string}> */
    public static function hours(): array
    {
        return [
            'pagi' => [7, 'Selamat pagi'],
            'siang' => [11, 'Selamat siang'],
            'sore' => [15, 'Selamat sore'],
            'malam' => [18, 'Selamat malam'],
        ];
    }

    #[DataProvider('hours')]
    public function test_salam_mengikuti_jam(int $hour, string $greeting): void
    {
        $this->assertSame($greeting, DashboardSummary::greeting(Carbon::create(2027, 1, 1, $hour)));
    }

    public function test_dasbor_kosong_menjelaskan_langkah_berikutnya(): void
    {
        $this->travelTo(Carbon::create(2027, 1, 4, 9));

        Livewire::test(Dashboard::class)
            ->assertSee('Selamat pagi, Sekretariat')
            ->assertSee('Senin, 4 Januari 2027')
            ->assertSee('15 isian web masih perlu dilengkapi')
            ->assertSee('Belum ada pesan')
            ->assertSee('Belum ada agenda mendatang')
            ->assertSee('Belum ada masa bakti aktif')
            ->assertSee('Kesiapan web publik');
    }

    public function test_kesiapan_dihitung_dari_isian_yang_sudah_ada(): void
    {
        $this->assertSame(0, (new DashboardSummary)->completeness());

        SiteSetting::current()->update(['address' => 'Jl. Uji', 'email' => 'a@example.test', 'whatsapp' => '0800', 'service_hours' => 'Senin']);
        $summary = new DashboardSummary;

        $this->assertSame(26, $summary->completeness());
        $this->assertNotContains('Alamat sekretariat', array_column($summary->missing(), 'label'));
        $this->assertContains(ManageSiteSettings::getUrl(['tab' => 'ketua']), array_column($summary->missing(), 'url'));
    }

    public function test_menampilkan_pekerjaan_pengurus_pesan_dan_event(): void
    {
        $period = ManagementPeriod::query()->create(['label' => '2026-2029', 'start_year' => 2026, 'end_year' => 2029, 'is_active' => true]);
        foreach ([['dr. A', 'Inti'], ['dr. B', 'Inti'], ['dr. A', 'Bidang Ilmiah']] as $i => [$name, $division]) {
            $period->members()->create(['name' => $name, 'position' => 'Anggota', 'division' => $division, 'sort_order' => $i]);
        }
        ContactMessage::query()->create(['topic' => 'event', 'name' => 'Pengirim Uji', 'email' => 'p@example.test', 'message' => '<script>alert(1)</script>', 'status' => 'baru']);
        Event::query()->create(['title' => 'Simposium Uji', 'category' => 'ilmiah', 'format' => 'offline', 'starts_at' => now()->addDays(3)]);
        News::query()->create(['title' => 'Draf', 'category' => 'kegiatan', 'body' => 'x']);

        $summary = new DashboardSummary;
        $this->assertSame(['Inti' => 2, 'Bidang Ilmiah' => 1], $summary->membersByDivision()->all());
        $this->assertSame(2, $summary->figures()[3]['value']);

        Livewire::test(Dashboard::class)
            ->assertSee('1 pesan belum dibaca')
            ->assertSee('1 draf berita menunggu')
            ->assertSee('Masa bakti 2026-2029')
            ->assertSee('Pengirim Uji')
            ->assertSee('Simposium Uji')
            ->assertSee('Belum tampil')
            ->assertDontSee('<script>alert(1)</script>', false);
    }

    public function test_tautan_tindakan_cepat_bisa_dibuka(): void
    {
        $rows = (new DashboardSummary)->contentRows();

        foreach ($rows as $row) {
            $this->get($row['url'])->assertOk();
            $this->get($row['addUrl'])->assertOk();
        }
    }
}
