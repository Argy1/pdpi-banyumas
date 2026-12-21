<?php

namespace Tests\Feature\Admin;

use App\Filament\Resources\Events\Pages\CreateEvent;
use App\Filament\Resources\News\Pages\CreateNews;
use App\Filament\Resources\Popups\Pages\ManagePopups;
use App\Models\Event;
use App\Models\News;
use App\Models\Popup;
use App\Models\User;
use Filament\Actions\CreateAction;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Livewire\Livewire;
use Tests\TestCase;

/** Slider beranda (dari Agenda dan Berita) dan popup: diisi di admin, tampil lewat API. */
class LandingContentTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Storage::fake('public');
        $this->actingAs(User::factory()->create());
    }

    private function event(array $attributes = []): Event
    {
        return Event::query()->create([
            'title' => 'Acara', 'category' => 'ilmiah', 'format' => 'offline', 'starts_at' => now()->addWeek(),
            'poster_path' => 'events/a.jpg', 'is_published' => true, 'show_in_slider' => true, ...$attributes,
        ]);
    }

    private function news(array $attributes = []): News
    {
        return News::query()->create([
            'title' => 'Berita', 'category' => 'kegiatan', 'body' => '<p>Isi</p>', 'published_at' => now()->subHour(),
            'cover_path' => 'news/a.jpg', 'show_in_slider' => true, ...$attributes,
        ]);
    }

    public function test_agenda_dari_admin_tampil_di_slider_dan_filenya_ikut_terhapus(): void
    {
        Livewire::test(CreateEvent::class)
            ->fillForm([
                'title' => 'Workshop', 'category' => 'pelatihan', 'format' => 'offline', 'starts_at' => now()->addWeek()->toDateTimeString(),
                'poster_path' => UploadedFile::fake()->image('poster.jpg', 1080, 1350),
                'mobile_image_path' => UploadedFile::fake()->image('tegak.jpg', 1080, 1350),
            ])
            ->call('create')
            ->assertHasNoFormErrors();

        $event = Event::query()->sole();
        $this->getJson('/api/v1/home')
            ->assertJsonPath('slides.0.kind', 'agenda')
            ->assertJsonPath('slides.0.title', 'Workshop')
            ->assertJsonPath('slides.0.url', '/event/workshop')
            ->assertJsonPath('slides.0.imageUrl', '/storage/'.$event->poster_path)
            ->assertJsonPath('slides.0.mobileImageUrl', '/storage/'.$event->mobile_image_path)
            ->assertJsonPath('slides.0.showWhole', true)
            ->assertJsonPath('slides.0.showTitle', true)
            ->assertJsonPath('slides.0.event.slug', 'workshop');

        $event->delete();
        Storage::disk('public')->assertMissing($event->poster_path);
        Storage::disk('public')->assertMissing($event->mobile_image_path);
    }

    public function test_gambar_wajib_hanya_selama_saklar_slider_menyala(): void
    {
        $data = ['title' => 'Rapat', 'category' => 'ilmiah', 'format' => 'offline', 'starts_at' => '2027-01-10 08:00'];

        Livewire::test(CreateEvent::class)->fillForm($data)->call('create')->assertHasFormErrors(['poster_path' => 'required']);
        Livewire::test(CreateEvent::class)->fillForm([...$data, 'show_in_slider' => false])->call('create')->assertHasNoFormErrors();

        $berita = ['title' => 'Kabar', 'category' => 'kegiatan', 'body' => '<p>Isi</p>'];
        Livewire::test(CreateNews::class)->fillForm([...$berita, 'show_in_slider' => true])->call('create')->assertHasFormErrors(['cover_path' => 'required']);
        // Bawaannya mati untuk berita.
        Livewire::test(CreateNews::class)->fillForm($berita)->call('create')->assertHasNoFormErrors();
        $this->assertFalse(News::query()->sole()->show_in_slider);
    }

    public function test_slider_berisi_agenda_mendatang_lalu_berita(): void
    {
        $this->event(['title' => 'Jauh', 'starts_at' => now()->addMonth()]);
        $this->event(['title' => 'Dekat', 'starts_at' => now()->addDay()]);
        $this->event(['title' => 'Lewat', 'starts_at' => now()->subWeek()]);
        $this->event(['title' => 'Disembunyikan', 'is_published' => false]);
        $this->event(['title' => 'Saklar mati', 'show_in_slider' => false]);
        $this->event(['title' => 'Tanpa poster', 'poster_path' => null]);
        $this->news(['title' => 'Lama', 'published_at' => now()->subMonth()]);
        $this->news(['title' => 'Baru', 'show_title' => false]);
        $this->news(['title' => 'Draf', 'published_at' => null]);
        $this->news(['title' => 'Tidak dipilih', 'show_in_slider' => false]);

        $response = $this->getJson('/api/v1/home')
            ->assertJsonPath('slides.2.kind', 'berita')
            ->assertJsonPath('slides.2.url', '/berita/baru')
            ->assertJsonPath('slides.2.showWhole', false)
            ->assertJsonPath('slides.2.showTitle', false)
            ->assertJsonPath('slides.2.news.slug', 'baru');

        $this->assertSame(['Dekat', 'Jauh', 'Baru', 'Lama'], array_column($response->json('slides'), 'title'));
    }

    public function test_slider_paling_banyak_delapan_slide(): void
    {
        foreach (range(1, 7) as $i) {
            $this->event(['title' => "Acara {$i}"]);
        }
        foreach (range(1, 3) as $i) {
            $this->news(['title' => "Berita {$i}"]);
        }

        $this->getJson('/api/v1/home')->assertJsonCount(8, 'slides')->assertJsonPath('slides.7.kind', 'berita');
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

    public function test_menu_yang_dihapus_tidak_bisa_dibuka_lagi(): void
    {
        $this->get('/admin/events')->assertOk()->assertSee('Agenda');
        $this->get('/admin/popups')->assertOk()->assertDontSee('Slider Beranda')->assertDontSee('Statistik')->assertDontSee('Peta Jalan');

        foreach (['slides', 'stats', 'partners', 'faqs', 'roadmap-items'] as $menu) {
            $this->get("/admin/{$menu}")->assertNotFound();
        }
    }
}
