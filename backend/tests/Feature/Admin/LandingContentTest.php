<?php

namespace Tests\Feature\Admin;

use App\Filament\Resources\Popups\Pages\ManagePopups;
use App\Filament\Resources\Slides\Pages\ManageSlides;
use App\Models\Popup;
use App\Models\Slide;
use App\Models\User;
use Filament\Actions\CreateAction;
use Filament\Actions\Testing\TestAction;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Livewire\Livewire;
use Tests\TestCase;

/** Slider beranda dan popup: diisi di admin, tampil lewat API. */
class LandingContentTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Storage::fake('public');
        $this->actingAs(User::factory()->create());
    }

    public function test_slide_ditambah_lewat_admin_tampil_di_beranda_dan_filenya_ikut_terhapus(): void
    {
        Livewire::test(ManageSlides::class)
            ->callAction(CreateAction::class, data: [
                'title' => 'Pelantikan',
                'image_path' => UploadedFile::fake()->image('lebar.jpg', 1920, 800),
                'mobile_image_path' => UploadedFile::fake()->image('tegak.jpg', 1080, 1350),
                'link_url' => '/event',
                'show_whole' => true,
            ])
            ->assertHasNoActionErrors();

        $slide = Slide::query()->sole();
        $this->getJson('/api/v1/home')
            ->assertJsonPath('slides.0.title', 'Pelantikan')
            ->assertJsonPath('slides.0.imageUrl', '/storage/'.$slide->image_path)
            ->assertJsonPath('slides.0.mobileImageUrl', '/storage/'.$slide->mobile_image_path)
            ->assertJsonPath('slides.0.linkUrl', '/event')
            ->assertJsonPath('slides.0.showWhole', true);

        Livewire::test(ManageSlides::class)->callAction(TestAction::make('delete')->table($slide));
        Storage::disk('public')->assertMissing($slide->image_path);
        Storage::disk('public')->assertMissing($slide->mobile_image_path);
    }

    public function test_tulisan_di_atas_slide_terkirim_dan_tombol_butuh_tautan(): void
    {
        Livewire::test(ManageSlides::class)
            ->callAction(CreateAction::class, data: [
                'title' => 'Seminar',
                'subtitle' => 'Daftar sekarang.',
                'image_path' => UploadedFile::fake()->image('a.jpg'),
                'link_url' => '/event',
                'button_label' => 'Lihat acara',
            ])
            ->assertHasNoActionErrors();
        Slide::query()->update(['is_published' => true]);

        Slide::query()->create(['title' => 'Poster', 'image_path' => 'slides/p.jpg', 'button_label' => 'Tanpa tautan', 'show_title' => false, 'is_published' => true, 'sort_order' => 5]);

        $this->getJson('/api/v1/home')
            ->assertJsonPath('slides.0.subtitle', 'Daftar sekarang.')
            ->assertJsonPath('slides.0.buttonLabel', 'Lihat acara')
            ->assertJsonPath('slides.0.showTitle', true)
            ->assertJsonPath('slides.1.buttonLabel', null)
            ->assertJsonPath('slides.1.showTitle', false);
    }

    public function test_tautan_slide_menolak_skema_berbahaya(): void
    {
        foreach (['javascript:alert(1)', '//situs-lain.test', 'bukan alamat'] as $link) {
            Livewire::test(ManageSlides::class)
                ->callAction(CreateAction::class, data: [
                    'title' => 'X', 'image_path' => UploadedFile::fake()->image('a.jpg'), 'link_url' => $link,
                ])
                ->assertHasActionErrors(['link_url']);
        }

        $this->assertDatabaseCount('slides', 0);
    }

    public function test_slide_yang_disembunyikan_tidak_terkirim_dan_urutannya_diikuti(): void
    {
        Slide::query()->create(['title' => 'Kedua', 'image_path' => 'slides/b.jpg', 'is_published' => true, 'sort_order' => 2]);
        Slide::query()->create(['title' => 'Pertama', 'image_path' => 'slides/a.jpg', 'is_published' => true, 'sort_order' => 1]);
        Slide::query()->create(['title' => 'Draf', 'image_path' => 'slides/c.jpg']);

        $this->getJson('/api/v1/home')
            ->assertJsonCount(2, 'slides')
            ->assertJsonPath('slides.0.title', 'Pertama')
            ->assertJsonPath('slides.1.title', 'Kedua');
    }

    public function test_popup_ditambah_lewat_admin_dan_tombol_harus_lengkap(): void
    {
        Livewire::test(ManagePopups::class)
            ->callAction(CreateAction::class, data: ['image_path' => UploadedFile::fake()->image('p.jpg'), 'button_label' => 'Daftar'])
            ->assertHasActionErrors(['button_url']);

        Livewire::test(ManagePopups::class)
            ->callAction(CreateAction::class, data: [
                'image_path' => UploadedFile::fake()->image('p.jpg'),
                'title' => 'Seminar',
                'text' => 'Ayo daftar.',
                'button_label' => 'Daftar',
                'button_url' => 'https://daftar.example.test',
            ])
            ->assertHasNoActionErrors();

        $popup = Popup::query()->sole();
        $this->getJson('/api/v1/settings')
            ->assertJsonPath('popups.0.layout', 'gambar')
            ->assertJsonPath('popups.0.title', 'Seminar')
            ->assertJsonPath('popups.0.imageUrl', '/storage/'.$popup->image_path)
            ->assertJsonPath('popups.0.buttonLabel', 'Daftar')
            ->assertJsonPath('popups.0.buttonUrl', 'https://daftar.example.test');
    }

    public function test_sambutan_ketua_dibuat_di_menu_popup_tanpa_gambar_dan_bisa_diurutkan(): void
    {
        // Sambutan wajib berteks; gambar tidak diminta karena fotonya dari tab Ketua.
        Livewire::test(ManagePopups::class)
            ->callAction(CreateAction::class, data: ['layout' => 'sambutan'])
            ->assertHasActionErrors(['text']);

        Livewire::test(ManagePopups::class)
            ->callAction(CreateAction::class, data: ['layout' => 'sambutan', 'text' => 'Salam sehat.', 'title' => 'Salam ketua'])
            ->assertHasNoActionErrors();
        Popup::query()->create(['title' => 'Poster', 'image_path' => 'popups/a.jpg', 'is_published' => true, 'sort_order' => 3]);
        Popup::query()->where('layout', 'sambutan')->update(['sort_order' => 1]);

        $this->getJson('/api/v1/settings')
            ->assertJsonCount(2, 'popups')
            ->assertJsonPath('popups.0.layout', 'sambutan')
            ->assertJsonPath('popups.0.title', 'Salam ketua')
            ->assertJsonPath('popups.0.text', 'Salam sehat.')
            ->assertJsonPath('popups.0.imageUrl', null)
            ->assertJsonPath('popups.1.layout', 'gambar')
            ->assertJsonMissingPath('chairman.popupText');
    }

    public function test_popup_berhenti_tampil_sesudah_tanggal_akhirnya(): void
    {
        $this->travelTo('2027-03-10 08:00:00');

        foreach (['Lewat' => '2027-03-09', 'Hari ini' => '2027-03-10', 'Tanpa batas' => null] as $title => $ends) {
            Popup::query()->create(['title' => $title, 'image_path' => 'popups/a.jpg', 'ends_on' => $ends, 'is_published' => true]);
        }
        Popup::query()->create(['title' => 'Draf', 'image_path' => 'popups/b.jpg']);

        $this->getJson('/api/v1/settings')
            ->assertJsonCount(2, 'popups')
            ->assertJsonPath('popups.0.title', 'Hari ini')
            ->assertJsonPath('popups.1.title', 'Tanpa batas');
    }

    public function test_halaman_menu_slider_dan_popup_bisa_dibuka(): void
    {
        $this->get('/admin/slides')->assertOk()->assertSee('Slider Beranda');
        $this->get('/admin/popups')->assertOk()->assertSee('Popup');
    }
}
