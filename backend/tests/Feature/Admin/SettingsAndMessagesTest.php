<?php

namespace Tests\Feature\Admin;

use App\Enums\MessageStatus;
use App\Filament\Pages\ManageSiteSettings;
use App\Filament\Resources\ContactMessages\ContactMessageResource;
use App\Filament\Resources\ContactMessages\Pages\ManageContactMessages;
use App\Models\ContactMessage;
use App\Models\SiteSetting;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Filament\Actions\Testing\TestAction;
use Filament\Forms\Components\Repeater;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Livewire\Livewire;
use Tests\TestCase;

class SettingsAndMessagesTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Storage::fake('public');
        Storage::fake('local');
        $this->actingAs(User::factory()->create());
    }

    private function message(): ContactMessage
    {
        return ContactMessage::query()->create([
            'topic' => 'keanggotaan', 'name' => 'Pengirim', 'email' => 'pengirim@example.test',
            'message' => 'Halo sekretariat', 'status' => MessageStatus::Unread,
        ]);
    }

    public function test_pengaturan_menampilkan_dan_menyimpan_data(): void
    {
        $this->seed(DatabaseSeeder::class);
        $undo = Repeater::fake();

        Livewire::test(ManageSiteSettings::class)
            ->assertSchemaStateSet(['name' => 'PDPI Cabang Banyumas'])
            ->fillForm([
                'address' => 'Jl. Uji 1',
                'chairman_photo_path' => [UploadedFile::fake()->image('ketua.jpg')],
                'mission' => [['item' => 'Misi satu'], ['item' => 'Misi dua']],
            ])
            ->call('save')
            ->assertHasNoFormErrors();

        $undo();
        $settings = SiteSetting::current();
        $this->assertSame('Jl. Uji 1', $settings->address);
        $this->assertSame(['Misi satu', 'Misi dua'], $settings->mission);
        $this->assertFalse($settings->show_contact_person);
        Storage::disk('public')->assertExists($settings->chairman_photo_path);
        $this->assertDatabaseCount('site_settings', 1);
    }

    public function test_foto_beranda_dan_alamat_direktori_bisa_diatur(): void
    {
        $this->seed(DatabaseSeeder::class);

        Livewire::test(ManageSiteSettings::class)
            ->assertSchemaStateSet(['directory_url' => SiteSetting::DEFAULT_DIRECTORY_URL])
            ->fillForm([
                'hero_image_path' => [UploadedFile::fake()->image('beranda.jpg', 1600, 900)],
                'hero_credit' => 'Foto uji',
                'hero_title' => 'Judul uji',
                'directory_url' => '',
            ])
            ->call('save')
            ->assertHasNoFormErrors();

        $settings = SiteSetting::current();
        Storage::disk('public')->assertExists($settings->hero_image_path);
        $this->getJson('/api/v1/settings')
            ->assertJsonPath('hero.title', 'Judul uji')
            ->assertJsonPath('hero.credit', 'Foto uji')
            ->assertJsonPath('hero.imageUrl', '/storage/'.$settings->hero_image_path)
            ->assertJsonPath('directoryUrl', null);
    }

    public function test_teks_popup_hanya_terkirim_bila_dinyalakan_dan_diisi(): void
    {
        $this->seed(DatabaseSeeder::class);
        $this->getJson('/api/v1/settings')->assertJsonPath('chairman.popupText', null);

        Livewire::test(ManageSiteSettings::class)
            ->assertSchemaStateSet(['popup_enabled' => true])
            ->fillForm(['popup_text' => 'Selamat datang.'])
            ->call('save')
            ->assertHasNoFormErrors();
        $this->getJson('/api/v1/settings')->assertJsonPath('chairman.popupText', 'Selamat datang.');

        Livewire::test(ManageSiteSettings::class)
            ->fillForm(['popup_enabled' => false])
            ->call('save')
            ->assertHasNoFormErrors();
        $this->getJson('/api/v1/settings')->assertJsonPath('chairman.popupText', null);

        Livewire::test(ManageSiteSettings::class)
            ->fillForm(['popup_text' => str_repeat('a', 401)])
            ->call('save')
            ->assertHasFormErrors(['popup_text']);
    }

    public function test_menyimpan_tanpa_perubahan_tidak_merusak_data(): void
    {
        // Tanpa Repeater::fake(): bentuk data di formulir sama seperti di browser.
        $this->seed(DatabaseSeeder::class);
        Storage::disk('public')->put('hero/lama.jpg', UploadedFile::fake()->image('lama.jpg')->getContent());
        SiteSetting::current()->update(['hero_cards' => [['title' => 'Event', 'url' => '/event', 'image_path' => 'hero/lama.jpg']]]);
        $before = SiteSetting::current()->attributesToArray();

        Livewire::test(ManageSiteSettings::class)->call('save')->assertHasNoFormErrors();

        $after = SiteSetting::current();
        $this->assertSame($before['mission'], $after->mission);
        $this->assertSame('hero/lama.jpg', $after->hero_cards[0]['image_path']);
        $this->assertSame($before['vision'], $after->vision);
        Storage::disk('public')->assertExists('hero/lama.jpg');
    }

    public function test_pengaturan_menolak_email_dan_tautan_yang_salah(): void
    {
        $undo = Repeater::fake();

        Livewire::test(ManageSiteSettings::class)
            ->fillForm([
                'email' => 'bukan-email',
                'instagram_url' => 'javascript:alert(1)',
            ])
            ->call('save')
            ->assertHasFormErrors(['email', 'instagram_url']);

        $undo();
    }

    public function test_membuka_pesan_menandainya_dibaca_lalu_bisa_diselesaikan_dan_dihapus(): void
    {
        $message = $this->message();
        $this->assertSame('1', ContactMessageResource::getNavigationBadge());

        Livewire::test(ManageContactMessages::class)->mountAction(TestAction::make('view')->table($message));
        $this->assertSame(MessageStatus::Read, $message->fresh()->status);
        $this->assertNull(ContactMessageResource::getNavigationBadge());

        Livewire::test(ManageContactMessages::class)->callAction(TestAction::make('resolve')->table($message->fresh()));
        $this->assertSame(MessageStatus::Resolved, $message->fresh()->status);
        $this->assertNotNull($message->fresh()->resolved_at);

        Livewire::test(ManageContactMessages::class)->callAction(TestAction::make('delete')->table($message->fresh()));
        $this->assertDatabaseCount('contact_messages', 0);
    }

    public function test_isi_pesan_dari_pengunjung_tidak_dijalankan_sebagai_html(): void
    {
        $message = $this->message();
        $message->update(['message' => "Baris satu\n<script>alert(1)</script>"]);

        Livewire::test(ManageContactMessages::class)
            // Daftar pesan juga tidak boleh menjalankannya.
            ->assertDontSee('<script>alert(1)</script>', false)
            ->mountAction(TestAction::make('view')->table($message))
            ->assertMountedActionModalSeeHtml('&lt;script&gt;alert(1)&lt;/script&gt;')
            ->assertMountedActionModalSeeHtml('Baris satu<br')
            ->assertMountedActionModalDontSeeHtml('<script>alert(1)</script>');
    }

    public function test_pesan_tidak_bisa_dibuat_dari_panel(): void
    {
        $this->assertFalse(ContactMessageResource::canCreate());
    }
}
