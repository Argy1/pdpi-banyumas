<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\URL;
use Tests\TestCase;

/** Panel admin dibuka lewat domain web publik; server di belakangnya tidak boleh membocorkan domainnya sendiri. */
class CanonicalHostTest extends TestCase
{
    use RefreshDatabase;

    private const PUBLIC = 'https://pdpi-banyumas.vercel.app';

    private const SERVER = 'https://web-production-uji.up.railway.app';

    public function test_halaman_masuk_memakai_domain_web_publik_walau_dipanggil_lewat_domain_server(): void
    {
        config(['web.public_url' => self::PUBLIC]);

        $html = $this->withHeaders(['X-Forwarded-Host' => 'web-production-uji.up.railway.app', 'X-Forwarded-Proto' => 'https'])
            ->get(self::SERVER.'/admin/login')
            ->assertOk()
            ->getContent();

        $this->assertMatchesRegularExpression('#data-update-uri="'.preg_quote(self::PUBLIC, '#').'/livewire-[^"]+/update"#', $html);
        $this->assertStringContainsString(self::PUBLIC.'/css/filament/', $html);
        $this->assertStringContainsString(self::PUBLIC.'/favicon.ico', $html);
        $this->assertStringNotContainsString('railway', $html);
        $this->assertStringNotContainsString('http://', str_replace(['http://www.w3.org', 'http://localhost'], '', $html));
    }

    public function test_pengalihan_tetap_di_domain_web_publik(): void
    {
        config(['web.public_url' => self::PUBLIC]);

        $this->get(self::SERVER.'/admin')->assertRedirect(self::PUBLIC.'/admin/login');
    }

    public function test_tanda_tangan_alamat_sah_walau_diperiksa_di_domain_server(): void
    {
        config(['web.public_url' => self::PUBLIC]);
        Route::get('/_uji/bertanda', fn (): string => 'ok')->name('uji.bertanda')->middleware('signed');
        Route::getRoutes()->refreshNameLookups();

        // Alamat dibuat sesudah permintaan pertama, seperti alamat unggahan Livewire di halaman admin.
        $this->get(self::SERVER.'/admin/login')->assertOk();
        $signed = URL::signedRoute('uji.bertanda');

        $this->assertStringStartsWith(self::PUBLIC.'/_uji/bertanda?', $signed);
        $this->get(self::SERVER.substr($signed, strlen(self::PUBLIC)))->assertOk();
        $this->get(self::SERVER.substr($signed, strlen(self::PUBLIC)).'x')->assertForbidden();
    }

    public function test_tanpa_alamat_web_publik_domain_permintaan_dipakai_apa_adanya(): void
    {
        config(['web.public_url' => null]);

        $html = $this->get('http://localhost/admin/login')->assertOk()->getContent();

        $this->assertStringContainsString('http://localhost/css/filament/', $html);
        $this->assertStringNotContainsString('vercel', $html);
    }
}
