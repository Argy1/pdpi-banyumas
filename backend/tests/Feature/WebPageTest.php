<?php

namespace Tests\Feature;

use App\Models\Event;
use App\Models\News;
use App\Models\SiteSetting;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class WebPageTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        // Templat sumber dipakai langsung, jadi test juga memastikan penandanya masih ada.
        config(['web.template' => base_path('../frontend/index.html')]);
        SiteSetting::current()->update(['name' => 'Cabang Uji']);
    }

    public function test_semua_halaman_bisa_dibuka_langsung_dari_alamatnya(): void
    {
        $paths = ['/', '/beranda', '/tentang', '/tentang/sejarah', '/tentang/mars', '/mars-pdpi', '/pengurus', '/anggota-muda', '/program', '/event', '/berita', '/galeri', '/dokumen', '/kontak'];

        foreach ($paths as $path) {
            $this->get($path)->assertOk()->assertSee('<div id="root"></div>', false)->assertSee('Cabang Uji</title>', false);
        }

        $this->get('/pengurus')
            ->assertSee('<title>Pengurus | Cabang Uji</title>', false)
            ->assertCookieMissing(config('session.cookie'));
    }

    public function test_berita_dan_event_punya_judul_sendiri_dan_aman(): void
    {
        $news = News::query()->create(['title' => 'Judul "<script>"', 'category' => 'kegiatan', 'excerpt' => 'Ringkas $1', 'body' => '<p>Isi</p>', 'published_at' => now()->subHour()]);
        $event = Event::query()->create(['title' => 'Seminar Paru', 'category' => 'ilmiah', 'format' => 'offline', 'starts_at' => now()->addDay(), 'is_published' => true]);

        $this->get("/berita/{$news->slug}")->assertOk()
            ->assertSee('<title>Judul &quot;&lt;script&gt;&quot; | Cabang Uji</title>', false)
            ->assertSee('content="Ringkas $1"', false)
            ->assertSee('<meta property="og:type" content="article" />', false);
        $this->get("/event/{$event->slug}")->assertOk()->assertSee('<title>Seminar Paru | Cabang Uji</title>', false);
        $this->assertSame(0, $news->fresh()->views);
    }

    public function test_alamat_tidak_ada_dan_draf_dijawab_404(): void
    {
        $draft = News::query()->create(['title' => 'Draf Rahasia', 'category' => 'kegiatan', 'body' => '<p>Isi</p>']);

        $this->get('/tidak-ada')->assertNotFound()->assertSee('<div id="root"></div>', false);
        $this->get("/berita/{$draft->slug}")->assertNotFound()->assertDontSee('Draf Rahasia');
    }

    public function test_alamat_milik_aplikasi_tidak_dijawab_web_publik(): void
    {
        // /storage tanpa tanda tangan ditolak Laravel (403) karena disk tertutup memakai alamat itu juga.
        foreach (['/api/v1/tidak-ada' => 404, '/storage/tidak-ada.jpg' => 403, '/admin/tidak-ada' => 404] as $path => $status) {
            $this->get($path)->assertStatus($status)->assertDontSee('<div id="root"></div>', false);
        }

        $this->get('/admin/login')->assertOk();
        $this->get('/up')->assertOk();
        $this->get('/login')->assertRedirect('/admin');
    }

    public function test_web_belum_dibangun_memberi_petunjuk(): void
    {
        config(['web.template' => base_path('tidak-ada.html')]);

        $this->get('/')->assertStatus(503);
    }

    public function test_sitemap_memuat_halaman_dan_isi_yang_terbit_saja(): void
    {
        News::query()->create(['title' => 'Terbit', 'category' => 'kegiatan', 'body' => '<p>Isi</p>', 'published_at' => now()->subHour()]);
        News::query()->create(['title' => 'Draf', 'category' => 'kegiatan', 'body' => '<p>Isi</p>']);

        $this->get('/sitemap.xml')->assertOk()
            ->assertHeader('Content-Type', 'application/xml; charset=UTF-8')
            ->assertSee('/berita/terbit</loc>', false)
            ->assertSee('/pengurus</loc>', false)
            ->assertDontSee('/berita/draf', false);
    }

    public function test_beranda_membawa_identitas_organisasi_untuk_mesin_pencari(): void
    {
        config(['web.public_url' => 'https://publik.example.test']);
        SiteSetting::current()->update(['address' => 'Jalan </script><b>', 'email' => 'cabang@example.test', 'instagram_url' => null]);

        $html = $this->get('/')->assertOk()->getContent();

        $this->assertSame(1, preg_match('#<script type="application/ld\+json">(.*?)</script>#s', $html, $match));
        [$organisation, $website] = json_decode($match[1], true, flags: JSON_THROW_ON_ERROR)['@graph'];

        $this->assertSame('Cabang Uji', $organisation['name']);
        $this->assertSame('https://publik.example.test', $organisation['url']);
        $this->assertSame('cabang@example.test', $organisation['email']);
        $this->assertSame('Jalan </script><b>', $organisation['address']['streetAddress']);
        $this->assertArrayNotHasKey('sameAs', $organisation);
        $this->assertSame('WebSite', $website['@type']);

        $this->get('/pengurus')->assertDontSee('application/ld+json', false);
    }

    public function test_tautan_canonical_dan_peta_situs_memakai_alamat_web_publik(): void
    {
        config(['web.public_url' => 'https://publik.example.test']);

        $this->get('/sitemap.xml')->assertSee('<loc>https://publik.example.test/event</loc>', false);
    }
}
