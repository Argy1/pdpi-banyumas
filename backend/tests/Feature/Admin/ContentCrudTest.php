<?php

namespace Tests\Feature\Admin;

use App\Filament\Resources\Documents\Pages\ManageDocuments;
use App\Filament\Resources\Events\Pages\CreateEvent;
use App\Filament\Resources\Events\Pages\EditEvent;
use App\Filament\Resources\Faqs\Pages\ManageFaqs;
use App\Filament\Resources\Galleries\Pages\ManageGalleries;
use App\Filament\Resources\ManagementPeriods\Pages\CreateManagementPeriod;
use App\Filament\Resources\ManagementPeriods\Pages\EditManagementPeriod;
use App\Filament\Resources\Milestones\Pages\ManageMilestones;
use App\Filament\Resources\News\Pages\CreateNews;
use App\Filament\Resources\News\Pages\EditNews;
use App\Filament\Resources\News\Pages\ListNews;
use App\Filament\Resources\Partners\Pages\ManagePartners;
use App\Filament\Resources\Programs\Pages\ManagePrograms;
use App\Filament\Resources\RoadmapItems\Pages\ManageRoadmapItems;
use App\Filament\Resources\Stats\Pages\ManageStats;
use App\Filament\Resources\YoungMembers\Pages\ManageYoungMembers;
use App\Models\Document;
use App\Models\Event;
use App\Models\Faq;
use App\Models\Gallery;
use App\Models\ManagementPeriod;
use App\Models\Milestone;
use App\Models\News;
use App\Models\Partner;
use App\Models\Program;
use App\Models\RoadmapItem;
use App\Models\Stat;
use App\Models\User;
use App\Models\YoungMember;
use Filament\Actions\CreateAction;
use Filament\Actions\DeleteAction;
use Filament\Actions\Testing\TestAction;
use Filament\Forms\Components\Repeater;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Livewire\Livewire;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;
use ZipArchive;

class ContentCrudTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Storage::fake('public');
        Storage::fake('local');
        $this->actingAs(User::factory()->create());
    }

    /**
     * Menu yang memakai jendela isian: halaman, model, data baru, perubahan.
     *
     * @return array<string, array{class-string, class-string, array<string, mixed>, array<string, mixed>}>
     */
    public static function modalResources(): array
    {
        return [
            'program' => [ManagePrograms::class, Program::class, ['title' => 'Program A', 'pillar' => 'Ilmiah', 'status' => 'berjalan'], ['title' => 'Program B']],
            'peta jalan' => [ManageRoadmapItems::class, RoadmapItem::class, ['year' => 2027, 'quarter' => 1, 'status' => 'rencana', 'task' => 'Tugas A'], ['task' => 'Tugas B']],
            'sejarah' => [ManageMilestones::class, Milestone::class, ['year' => 1973, 'description' => 'Peristiwa A'], ['description' => 'Peristiwa B']],
            'mitra' => [ManagePartners::class, Partner::class, ['name' => 'Mitra A', 'url' => 'https://example.test'], ['name' => 'Mitra B']],
            'faq' => [ManageFaqs::class, Faq::class, ['question' => 'Tanya A?', 'answer' => 'Jawab'], ['question' => 'Tanya B?']],
            'statistik' => [ManageStats::class, Stat::class, ['label' => 'Anggota', 'value' => 10, 'placement' => 'beranda'], ['value' => 20]],
            'anggota muda' => [ManageYoungMembers::class, YoungMember::class, ['name' => 'dr. Uji A'], ['name' => 'dr. Uji B']],
        ];
    }

    #[DataProvider('modalResources')]
    public function test_tambah_ubah_hapus_lewat_jendela_isian(string $page, string $model, array $data, array $changes): void
    {
        Livewire::test($page)
            ->callAction(CreateAction::class, data: $data)
            ->assertHasNoActionErrors();

        $record = $model::query()->sole();

        Livewire::test($page)
            ->callAction(TestAction::make('edit')->table($record), data: $changes)
            ->assertHasNoActionErrors();

        $this->assertDatabaseHas($record->getTable(), $changes);

        Livewire::test($page)->callAction(TestAction::make('delete')->table($record));

        $this->assertDatabaseCount($record->getTable(), 0);
    }

    public function test_berita_disimpan_sebagai_draf_lalu_diterbitkan_dan_ditarik(): void
    {
        Livewire::test(CreateNews::class)
            ->fillForm(['title' => 'Berita Baru', 'category' => 'kegiatan', 'body' => '<p>Isi berita</p>'])
            ->call('create')
            ->assertHasNoFormErrors();

        $news = News::query()->sole();
        $this->assertNull($news->published_at);
        $this->assertSame(0, News::query()->published()->count());

        Livewire::test(ListNews::class)->callAction(TestAction::make('publish')->table($news));
        $this->assertSame(1, News::query()->published()->count());

        Livewire::test(ListNews::class)->callAction(TestAction::make('unpublish')->table($news->fresh()));
        $this->assertSame(0, News::query()->published()->count());

        Livewire::test(EditNews::class, ['record' => $news->slug])
            ->fillForm(['title' => 'Judul Diubah'])
            ->call('save')
            ->assertHasNoFormErrors();
        $this->assertSame('berita-baru', $news->fresh()->slug);

        Livewire::test(EditNews::class, ['record' => $news->slug])->callAction(DeleteAction::class);
        $this->assertDatabaseCount('news', 0);
    }

    public function test_berita_menolak_isian_wajib_yang_kosong(): void
    {
        Livewire::test(CreateNews::class)
            ->fillForm(['title' => ''])
            ->call('create')
            // Editor teks memakai aturannya sendiri, jadi cukup dipastikan kolom isi ditolak.
            ->assertHasFormErrors(['title' => 'required', 'category' => 'required', 'body']);

        $this->assertDatabaseCount('news', 0);
    }

    public function test_event_tambah_ubah_hapus(): void
    {
        Livewire::test(CreateEvent::class)
            ->fillForm(['title' => 'Simposium', 'category' => 'ilmiah', 'format' => 'offline', 'starts_at' => '2027-01-10 08:00', 'quota' => 50])
            ->call('create')
            ->assertHasNoFormErrors();

        $event = Event::query()->sole();

        Livewire::test(EditEvent::class, ['record' => $event->slug])
            ->fillForm(['city' => 'Purwokerto'])
            ->call('save')
            ->assertHasNoFormErrors();
        $this->assertSame('Purwokerto', $event->fresh()->city);

        Livewire::test(EditEvent::class, ['record' => $event->slug])->callAction(DeleteAction::class);
        $this->assertDatabaseCount('events', 0);
    }

    public function test_event_menolak_waktu_selesai_terbalik_dan_tautan_berbahaya(): void
    {
        Livewire::test(CreateEvent::class)
            ->fillForm([
                'title' => 'Salah', 'category' => 'ilmiah', 'format' => 'offline',
                'starts_at' => '2027-01-10 08:00', 'ends_at' => '2027-01-09 08:00',
                'registration_url' => 'javascript:alert(1)',
            ])
            ->call('create')
            ->assertHasFormErrors(['ends_at', 'registration_url']);

        $this->assertDatabaseCount('events', 0);
    }

    public function test_dokumen_disimpan_privat_dengan_jenis_dan_ukuran_otomatis(): void
    {
        Livewire::test(ManageDocuments::class)
            ->callAction(CreateAction::class, data: [
                'title' => 'Pedoman', 'category' => 'klinis',
                'file_path' => UploadedFile::fake()->createWithContent('pedoman.pdf', str_repeat('a', 2048)),
            ])
            ->assertHasNoActionErrors();

        $document = Document::query()->sole();
        $this->assertSame('pdf', $document->file_type);
        $this->assertSame(2048, $document->file_size);
        $this->assertFalse($document->is_published);
        Storage::disk('local')->assertExists($document->file_path);
        $this->assertSame([], Storage::disk('public')->allFiles());

        Livewire::test(ManageDocuments::class)
            ->callAction(TestAction::make('edit')->table($document), data: ['title' => 'Pedoman Baru'])
            ->assertHasNoActionErrors();
        $this->assertSame('Pedoman Baru', $document->fresh()->title);

        Livewire::test(ManageDocuments::class)->callAction(TestAction::make('delete')->table($document));
        Storage::disk('local')->assertMissing($document->file_path);
    }

    public function test_dokumen_menolak_jenis_file_lain_dan_file_terlalu_besar(): void
    {
        $rejected = [
            UploadedFile::fake()->create('skrip.php', 5, 'application/x-php'),
            UploadedFile::fake()->create('besar.pdf', 10241, 'application/pdf'),
        ];

        foreach ($rejected as $file) {
            Livewire::test(ManageDocuments::class)
                ->callAction(CreateAction::class, data: ['title' => 'X', 'category' => 'klinis', 'file_path' => $file])
                ->assertHasActionErrors(['file_path']);
        }

        $this->assertDatabaseCount('documents', 0);
    }

    private function archive(string $name, string $entry): UploadedFile
    {
        $path = tempnam(sys_get_temp_dir(), 'zip');
        $zip = new ZipArchive;
        $zip->open($path, ZipArchive::OVERWRITE);
        $zip->addFromString($entry, '<a/>');
        $zip->close();
        $contents = file_get_contents($path);
        unlink($path);

        return UploadedFile::fake()->createWithContent($name, $contents)->mimeType('application/zip');
    }

    public function test_excel_yang_terbaca_sebagai_zip_diterima_dengan_ekstensi_yang_benar(): void
    {
        Livewire::test(ManageDocuments::class)
            ->callAction(CreateAction::class, data: [
                'title' => 'Rekap', 'category' => 'laporan', 'file_path' => $this->archive('rekap.xlsx', 'xl/workbook.xml'),
            ])
            ->assertHasNoActionErrors();

        $this->assertSame('xlsx', Document::query()->sole()->file_type);
    }

    public function test_arsip_zip_biasa_ditolak_walau_bernama_dokumen(): void
    {
        Livewire::test(ManageDocuments::class)
            ->callAction(CreateAction::class, data: [
                'title' => 'Arsip', 'category' => 'laporan', 'file_path' => $this->archive('arsip.docx', 'catatan.txt'),
            ])
            ->assertHasActionErrors(['file_path']);

        $this->assertDatabaseCount('documents', 0);
    }

    public function test_galeri_menolak_svg_dan_menghapus_file_lama(): void
    {
        Livewire::test(ManageGalleries::class)
            ->callAction(CreateAction::class, data: [
                'title' => 'Skrip', 'photos' => [UploadedFile::fake()->create('x.svg', 2, 'image/svg+xml')],
            ])
            ->assertHasActionErrors(['photos']);

        Livewire::test(ManageGalleries::class)
            ->callAction(CreateAction::class, data: ['title' => 'Foto', 'photos' => [UploadedFile::fake()->image('foto.jpg')]])
            ->assertHasNoActionErrors();

        $gallery = Gallery::query()->sole();
        $oldPath = $gallery->photoPaths()[0];
        Storage::disk('public')->assertExists($oldPath);

        $gallery->update(['photos' => ['gallery/baru.jpg']]);
        Storage::disk('public')->assertMissing($oldPath);

        Livewire::test(ManageGalleries::class)->callAction(TestAction::make('delete')->table($gallery));
        $this->assertDatabaseCount('galleries', 0);
    }

    public function test_album_galeri_menerima_banyak_foto_dan_menghapus_yang_dibuang(): void
    {
        Livewire::test(ManageGalleries::class)
            ->callAction(CreateAction::class, data: [
                'title' => 'Seminar',
                'photos' => [
                    UploadedFile::fake()->image('satu.jpg'),
                    UploadedFile::fake()->image('dua.png'),
                    UploadedFile::fake()->image('tiga.webp'),
                ],
            ])
            ->assertHasNoActionErrors();

        $gallery = Gallery::query()->sole();
        $paths = $gallery->photoPaths();
        $this->assertCount(3, $paths);
        foreach ($paths as $path) {
            Storage::disk('public')->assertExists($path);
        }

        // Membuang satu foto menghapus filenya; dua lainnya tetap ada dan urutannya terjaga.
        $gallery->update(['photos' => [$paths[2], $paths[0]]]);
        Storage::disk('public')->assertMissing($paths[1]);
        Storage::disk('public')->assertExists($paths[0]);
        Storage::disk('public')->assertExists($paths[2]);
        $this->assertSame([$paths[2], $paths[0]], $gallery->fresh()->photoPaths());

        // Menghapus album menghapus semua fotonya.
        Livewire::test(ManageGalleries::class)->callAction(TestAction::make('delete')->table($gallery));
        Storage::disk('public')->assertMissing($paths[0]);
        Storage::disk('public')->assertMissing($paths[2]);
    }

    public function test_album_galeri_menolak_lebih_dari_batas_foto(): void
    {
        $photos = array_map(fn (int $i) => UploadedFile::fake()->image("f{$i}.jpg"), range(1, 41));

        Livewire::test(ManageGalleries::class)
            ->callAction(CreateAction::class, data: ['title' => 'Terlalu banyak', 'photos' => $photos])
            ->assertHasActionErrors(['photos']);

        $this->assertDatabaseCount('galleries', 0);
    }

    public function test_masa_bakti_dan_pengurus_tambah_ubah_hapus(): void
    {
        $undo = Repeater::fake();

        Livewire::test(CreateManagementPeriod::class)
            ->fillForm([
                'label' => '2030-2033', 'start_year' => 2030, 'end_year' => 2033, 'is_active' => true,
                'members' => [
                    ['name' => 'dr. Satu', 'position' => 'Ketua', 'division' => 'Inti'],
                    ['name' => 'dr. Dua', 'position' => 'Sekretaris', 'division' => 'Inti'],
                ],
            ])
            ->call('create')
            ->assertHasNoFormErrors();

        $period = ManagementPeriod::query()->sole();
        $this->assertSame(['dr. Satu', 'dr. Dua'], $period->members->pluck('name')->all());
        $this->assertFalse($period->decree_is_public);

        Livewire::test(EditManagementPeriod::class, ['record' => $period->getKey()])
            ->fillForm(['members' => [['name' => 'dr. Tiga', 'position' => 'Ketua', 'division' => 'Inti']]])
            ->call('save')
            ->assertHasNoFormErrors();
        $this->assertSame(['dr. Tiga'], $period->fresh()->members->pluck('name')->all());

        $undo();

        Livewire::test(EditManagementPeriod::class, ['record' => $period->getKey()])->callAction(DeleteAction::class);
        $this->assertDatabaseCount('management_periods', 0);
        $this->assertDatabaseCount('management_members', 0);
    }

    public function test_tahun_selesai_tidak_boleh_sebelum_tahun_mulai(): void
    {
        Livewire::test(CreateManagementPeriod::class)
            ->fillForm(['label' => 'X', 'start_year' => 2030, 'end_year' => 2029])
            ->call('create')
            ->assertHasFormErrors(['end_year']);
    }

    public function test_menghapus_masa_bakti_juga_menghapus_foto_pengurus(): void
    {
        Storage::disk('public')->put('management/foto.jpg', 'x');
        $period = ManagementPeriod::query()->create(['label' => 'A', 'start_year' => 2026, 'end_year' => 2029]);
        $period->members()->create(['name' => 'dr. Foto', 'position' => 'Ketua', 'division' => 'Inti', 'photo_path' => 'management/foto.jpg']);

        $period->delete();

        Storage::disk('public')->assertMissing('management/foto.jpg');
    }
}
