<?php

namespace Tests\Feature;

use App\Models\User;
use Dotenv\Dotenv;
use Filament\Auth\Pages\Login;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Livewire\Livewire;
use Tests\TestCase;

class SecurityTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        config(['web.template' => base_path('../frontend/index.html')]);
    }

    public function test_semua_jawaban_membawa_header_pelindung(): void
    {
        foreach (['/', '/api/v1/settings', '/admin/login', '/sitemap.xml'] as $path) {
            $this->get($path)->assertOk()
                ->assertHeader('X-Content-Type-Options', 'nosniff')
                ->assertHeader('X-Frame-Options', 'SAMEORIGIN')
                ->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
                ->assertHeaderMissing('Strict-Transport-Security');
        }
    }

    public function test_web_publik_hanya_boleh_menjalankan_skrip_sendiri(): void
    {
        $policy = $this->get('/berita')->headers->get('Content-Security-Policy');

        $this->assertStringContainsString("script-src 'self';", $policy);
        $this->assertStringContainsString("object-src 'none'", $policy);
    }

    public function test_https_dipaksa_hanya_di_server_produksi(): void
    {
        $this->app['env'] = 'production';

        $this->get('https://localhost/')->assertHeader('Strict-Transport-Security', 'max-age=31536000');
    }

    public function test_situs_lain_tidak_diberi_akses_ke_api(): void
    {
        $this->get('/api/v1/settings', ['Origin' => 'https://jahat.example'])
            ->assertOk()
            ->assertHeaderMissing('Access-Control-Allow-Origin');
    }

    public function test_percobaan_login_dibatasi(): void
    {
        $user = User::factory()->create(['password' => 'kata-sandi-benar-123']);
        $login = Livewire::test(Login::class);

        foreach (range(1, 5) as $attempt) {
            $login->fillForm(['email' => $user->email, 'password' => 'salah'])->call('authenticate');
        }

        // Percobaan keenam ditolak walaupun kata sandinya benar.
        $login->fillForm(['email' => $user->email, 'password' => 'kata-sandi-benar-123'])->call('authenticate')->assertNotified();

        $this->assertGuest();
    }

    public function test_login_benar_berhasil_sebelum_batas_tercapai(): void
    {
        $user = User::factory()->create(['password' => 'kata-sandi-benar-123']);

        Livewire::test(Login::class)->fillForm(['email' => $user->email, 'password' => 'kata-sandi-benar-123'])->call('authenticate');

        $this->assertAuthenticatedAs($user);
    }

    public function test_contoh_pengaturan_produksi_mematikan_mode_debug(): void
    {
        $values = Dotenv::parse((string) file_get_contents(base_path('.env.production.example')));

        $this->assertSame('production', $values['APP_ENV']);
        $this->assertSame('false', $values['APP_DEBUG']);
        $this->assertSame('true', $values['SESSION_SECURE_COOKIE']);
        $this->assertSame('', $values['APP_KEY']);
        $this->assertSame('', $values['DB_PASSWORD']);
    }
}
