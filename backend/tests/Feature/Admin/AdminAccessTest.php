<?php

namespace Tests\Feature\Admin;

use App\Models\Event;
use App\Models\ManagementPeriod;
use App\Models\News;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Route;
use Tests\TestCase;

class AdminAccessTest extends TestCase
{
    use RefreshDatabase;

    /** @return list<string> Semua alamat panel selain halaman masuk. */
    private function adminUrls(): array
    {
        $news = News::query()->create(['title' => 'Berita', 'category' => 'kegiatan', 'body' => 'Isi']);
        $event = Event::query()->create(['title' => 'Acara', 'category' => 'ilmiah', 'format' => 'offline', 'starts_at' => now()]);
        $period = ManagementPeriod::query()->create(['label' => 'A', 'start_year' => 2026, 'end_year' => 2029]);
        $keys = ['news' => $news->slug, 'events' => $event->slug, 'management-periods' => $period->getKey()];

        $urls = [];

        foreach (Route::getRoutes() as $route) {
            $uri = $route->uri();

            if (! in_array('GET', $route->methods(), true) || ! preg_match('#^admin(/|$)#', $uri) || $uri === 'admin/login') {
                continue;
            }

            $urls[] = '/'.preg_replace_callback('#admin/([^/]+)/\{record\}#', fn (array $m) => "admin/{$m[1]}/{$keys[$m[1]]}", $uri);
        }

        return $urls;
    }

    public function test_tamu_ditolak_di_semua_halaman_panel(): void
    {
        $urls = $this->adminUrls();
        $this->assertGreaterThanOrEqual(20, count($urls));

        foreach ($urls as $url) {
            $this->get($url)->assertRedirect('/admin/login');
        }
    }

    public function test_admin_bisa_membuka_semua_halaman_panel(): void
    {
        $this->actingAs(User::factory()->create());

        foreach ($this->adminUrls() as $url) {
            $this->get($url)->assertOk();
        }
    }

    public function test_akun_admin_boleh_masuk_di_lingkungan_produksi(): void
    {
        config(['app.env' => 'production']);
        $this->app['env'] = 'production';

        $this->actingAs(User::factory()->create())->get('/admin')->assertOk();
    }

    public function test_tidak_ada_pendaftaran_atau_reset_password_lewat_web(): void
    {
        $this->get('/admin/register')->assertNotFound();
        $this->get('/admin/password-reset/request')->assertNotFound();
    }
}
