<?php

namespace Tests\Feature\Api;

use App\Models\Document;
use App\Models\Event;
use App\Models\Gallery;
use App\Models\ManagementPeriod;
use App\Models\News;
use App\Models\Program;
use App\Models\SiteSetting;
use App\Models\Stat;
use App\Models\YoungMember;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class PublicApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Storage::fake('local');
        Storage::fake('public');
    }

    private function news(array $attributes = []): News
    {
        return News::query()->create([
            'title' => 'Berita', 'category' => 'kegiatan', 'body' => '<p>Isi</p>', 'published_at' => now()->subHour(), ...$attributes,
        ]);
    }

    private function event(array $attributes = []): Event
    {
        return Event::query()->create([
            'title' => 'Acara', 'category' => 'ilmiah', 'format' => 'offline', 'starts_at' => now()->addWeek(),
            'registration_status' => 'open', 'registration_url' => 'https://example.test/daftar', 'is_published' => true, ...$attributes,
        ]);
    }

    private function document(array $attributes = []): Document
    {
        $path = 'documents/'.($attributes['title'] ?? 'a').'.pdf';
        Storage::disk('local')->put($path, 'isi');

        return Document::query()->create(['title' => 'a', 'category' => 'klinis', 'file_path' => $path, 'is_published' => true, ...$attributes]);
    }

    public function test_pengaturan_tidak_membocorkan_narahubung_sebelum_diizinkan(): void
    {
        SiteSetting::current()->update(['contact_person_name' => 'Narahubung', 'contact_person_phone' => '081234567890', 'email' => 'a@example.test']);

        $response = $this->getJson('/api/v1/settings')->assertOk()->assertJsonPath('email', 'a@example.test')->assertJsonPath('contactPerson', null);
        $this->assertStringNotContainsString('081234567890', $response->getContent());

        SiteSetting::current()->update(['show_contact_person' => true]);

        $this->getJson('/api/v1/settings')->assertJsonPath('contactPerson.phone', '081234567890');
    }

    public function test_pengaturan_memberi_alamat_file_tanpa_domain_dan_nama_ketua_dari_sk(): void
    {
        SiteSetting::current()->update(['logo_path' => 'branding/logo.png']);
        $period = ManagementPeriod::query()->create(['label' => 'A', 'start_year' => 2026, 'end_year' => 2029, 'is_active' => true]);
        $period->members()->create(['name' => 'dr. Ketua', 'position' => 'Ketua', 'division' => 'Pengurus Inti', 'sort_order' => 1]);

        $this->getJson('/api/v1/settings')
            ->assertJsonPath('logoUrl', '/storage/branding/logo.png')
            ->assertJsonPath('chairman.name', 'dr. Ketua');
    }

    public function test_bawaan_beranda_kosong_dan_direktori_tersaring_cabang(): void
    {
        $this->getJson('/api/v1/settings')
            ->assertOk()
            ->assertJsonPath('hero.imageUrl', null)
            ->assertJsonPath('hero.title', null)
            ->assertJsonPath('directoryUrl', 'https://www.direktoripdpi.com/anggota?pd=Cabang+Banyumas');
    }

    public function test_kepengurusan_hanya_menampilkan_masa_bakti_aktif(): void
    {
        $this->getJson('/api/v1/management')->assertOk()->assertJsonPath('period', null);

        ManagementPeriod::query()->create(['label' => 'Lama', 'start_year' => 2023, 'end_year' => 2026]);
        $period = ManagementPeriod::query()->create(['label' => '2026-2029', 'start_year' => 2026, 'end_year' => 2029, 'is_active' => true]);
        $period->members()->create(['name' => 'dr. A', 'position' => 'Ketua', 'division' => 'Inti']);
        $period->members()->create(['name' => 'dr. A', 'position' => 'Anggota', 'division' => 'Etik']);

        $this->getJson('/api/v1/management')
            ->assertJsonPath('period.label', '2026-2029')
            ->assertJsonPath('period.uniqueMembers', 1)
            ->assertJsonCount(2, 'period.members');
    }

    public function test_sk_tertutup_sampai_diizinkan(): void
    {
        Storage::disk('local')->put('decrees/sk.pdf', 'rahasia');
        $period = ManagementPeriod::query()->create(['label' => '2026-2029', 'start_year' => 2026, 'end_year' => 2029, 'is_active' => true, 'decree_path' => 'decrees/sk.pdf']);

        $this->getJson('/api/v1/management')->assertJsonPath('period.decreeUrl', null);
        $this->get('/api/v1/management/decree')->assertNotFound();

        $period->update(['decree_is_public' => true]);

        $this->getJson('/api/v1/management')->assertJsonPath('period.decreeUrl', '/api/v1/management/decree');
        $this->get('/api/v1/management/decree')->assertOk()->assertDownload('sk-pengurus-2026-2029.pdf');
    }

    public function test_draf_dan_berita_terjadwal_tidak_bisa_dibaca(): void
    {
        $this->news(['title' => 'Terbit']);
        $draft = $this->news(['title' => 'Draf', 'published_at' => null]);
        $later = $this->news(['title' => 'Nanti', 'published_at' => now()->addDay()]);

        $this->getJson('/api/v1/news')->assertJsonPath('meta.total', 1)->assertJsonPath('data.0.title', 'Terbit')->assertJsonPath('featured.title', 'Terbit');
        $this->getJson("/api/v1/news/{$draft->slug}")->assertNotFound();
        $this->getJson("/api/v1/news/{$later->slug}")->assertNotFound();
    }

    public function test_isi_berita_dibersihkan_dan_dihitung_dibaca(): void
    {
        $news = $this->news(['body' => '<h2>Judul</h2><p onclick="x()">Aman <a href="javascript:alert(1)">tautan</a></p><script>alert(2)</script><iframe src="https://jahat.test"></iframe>']);
        $updatedAt = $news->updated_at;

        $this->travel(1)->minutes();
        $html = $this->getJson("/api/v1/news/{$news->slug}")->assertOk()->json('bodyHtml');

        $this->assertStringContainsString('<h2>Judul</h2>', $html);
        foreach (['onclick', 'javascript:', '<script', '<iframe', 'alert(2)'] as $forbidden) {
            $this->assertStringNotContainsString($forbidden, $html);
        }
        $this->assertSame(1, $news->fresh()->views);
        $this->assertEquals($updatedAt, $news->fresh()->updated_at);
    }

    public function test_cari_saring_urut_dan_halaman_berita(): void
    {
        foreach (range(1, 7) as $i) {
            $this->news(['title' => "Rutin {$i}", 'published_at' => now()->subDays($i)]);
        }
        $this->news(['title' => 'Khusus 100%', 'category' => 'ilmiah', 'views' => 0, 'published_at' => now()->subDays(30)]);

        $this->getJson('/api/v1/news')->assertJsonPath('meta.lastPage', 2)->assertJsonCount(6, 'data');
        $this->getJson('/api/v1/news?page=2')->assertJsonCount(2, 'data');
        $this->getJson('/api/v1/news?page=999')->assertJsonPath('meta.page', 2);
        $this->getJson('/api/v1/news?category=ilmiah')->assertJsonPath('meta.total', 1);
        $this->getJson('/api/v1/news?q='.urlencode('100%'))->assertJsonPath('meta.total', 1);
        $this->getJson('/api/v1/news?q=%25%25')->assertJsonPath('meta.total', 0);
        $this->getJson('/api/v1/news?q=_')->assertJsonPath('meta.total', 0);
        $this->getJson('/api/v1/news?sort=oldest')->assertJsonPath('data.0.title', 'Khusus 100%');
        $this->getJson('/api/v1/news?q[]=x&page[]=2')->assertOk()->assertJsonPath('meta.total', 8);
    }

    public function test_event_tersembunyi_tidak_tampil_dan_yang_lewat_tertutup(): void
    {
        $this->event(['title' => 'Mendatang', 'city' => 'Purwokerto']);
        $this->event(['title' => 'Lewat', 'city' => 'Cilacap', 'starts_at' => now()->subWeek()]);
        $hidden = $this->event(['title' => 'Rahasia', 'city' => 'Tersembunyi', 'is_published' => false]);

        $this->getJson('/api/v1/events')
            ->assertJsonPath('meta.total', 2)
            ->assertJsonPath('facets.cities', ['Cilacap', 'Purwokerto'])
            ->assertJsonPath('data.1.registrationStatus', 'closed')
            ->assertJsonPath('data.1.registrationUrl', null);
        $this->getJson('/api/v1/events?city=Purwokerto')->assertJsonPath('data.0.registrationUrl', 'https://example.test/daftar');
        $this->getJson("/api/v1/events/{$hidden->slug}")->assertNotFound();
    }

    public function test_hanya_dokumen_publik_yang_bisa_dilihat_dan_diunduh(): void
    {
        $public = $this->document(['title' => 'Pedoman', 'document_date' => '2026-03-01']);
        $private = $this->document(['title' => 'Internal', 'is_published' => false]);

        $response = $this->getJson('/api/v1/documents')->assertJsonPath('meta.total', 1)->assertJsonPath('data.0.fileType', 'pdf');
        $this->assertStringNotContainsString($public->file_path, $response->getContent());
        $this->get("/api/v1/documents/{$public->id}/download")->assertOk()->assertDownload('pedoman.pdf');
        $this->get("/api/v1/documents/{$private->id}/download")->assertNotFound();
        $this->getJson('/api/v1/documents?year=2026&type=pdf')->assertJsonPath('meta.total', 1);
        $this->getJson('/api/v1/documents?year=2025')->assertJsonPath('meta.total', 0);
    }

    public function test_hanya_yang_diizinkan_tampil(): void
    {
        Program::query()->create(['title' => 'P', 'pillar' => 'Ilmiah', 'status' => 'berjalan']);
        YoungMember::query()->create(['name' => 'dr. Belum Setuju']);
        Gallery::query()->create(['title' => 'F', 'photos' => ['gallery/f.jpg']]);

        $this->getJson('/api/v1/programs')->assertJsonCount(0, 'programs');
        $this->getJson('/api/v1/young-members')->assertJsonCount(0);
        $this->getJson('/api/v1/galleries')->assertJsonCount(0);
        $this->getJson('/api/v1/home')->assertJsonCount(0, 'galleries');
    }

    public function test_album_galeri_memuat_semua_foto_dengan_sampul_foto_pertama(): void
    {
        Gallery::query()->create(['title' => 'Seminar', 'photos' => ['gallery/a.jpg', 'gallery/b.jpg', 'gallery/c.jpg'], 'is_published' => true]);
        Gallery::query()->create(['title' => 'Satu foto', 'photos' => ['gallery/z.jpg'], 'is_published' => true, 'sort_order' => 5]);
        Gallery::query()->create(['title' => 'Kosong', 'photos' => [], 'is_published' => true, 'sort_order' => 9]);

        $this->getJson('/api/v1/galleries')
            ->assertJsonCount(2)
            ->assertJsonPath('0.title', 'Seminar')
            ->assertJsonPath('0.imageUrl', '/storage/gallery/a.jpg')
            ->assertJsonPath('0.photos', ['/storage/gallery/a.jpg', '/storage/gallery/b.jpg', '/storage/gallery/c.jpg'])
            ->assertJsonPath('1.photos', ['/storage/gallery/z.jpg']);
        $this->getJson('/api/v1/home')->assertJsonCount(2, 'galleries');
    }

    public function test_statistik_per_halaman_dan_alamat_lain(): void
    {
        Stat::query()->create(['label' => 'Anggota', 'value' => 22, 'placement' => 'beranda']);

        $this->getJson('/api/v1/stats/beranda')->assertJsonPath('0.value', 22);
        $this->getJson('/api/v1/home')->assertJsonPath('stats.0.label', 'Anggota');
        foreach (['milestones', 'faqs'] as $path) {
            $this->getJson("/api/v1/{$path}")->assertOk()->assertExactJson([]);
        }
        $this->getJson('/api/v1/tidak-ada')->assertNotFound();
    }
}
