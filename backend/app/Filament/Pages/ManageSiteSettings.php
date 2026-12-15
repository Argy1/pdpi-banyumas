<?php

namespace App\Filament\Pages;

use App\Filament\Support\Uploads;
use App\Models\SiteSetting;
use BackedEnum;
use Filament\Actions\Action;
use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Notifications\Notification;
use Filament\Pages\Page;
use Filament\Schemas\Components\Actions;
use Filament\Schemas\Components\EmbeddedSchema;
use Filament\Schemas\Components\Form;
use Filament\Schemas\Components\Tabs;
use Filament\Schemas\Components\Tabs\Tab;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;

/** Identitas, kontak, dan isi tetap web: satu formulir untuk satu baris data. */
class ManageSiteSettings extends Page
{
    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedCog6Tooth;

    protected static ?int $navigationSort = 2;

    protected static ?string $navigationLabel = 'Pengaturan Cabang';

    protected static ?string $title = 'Pengaturan Cabang';

    protected static ?string $slug = 'pengaturan';

    /** @var array<string, mixed>|null */
    public ?array $data = [];

    public function mount(): void
    {
        $this->form->fill(SiteSetting::current()->attributesToArray());
    }

    public function form(Schema $schema): Schema
    {
        return $schema->statePath('data')->components([
            Tabs::make()->persistTabInQueryString()->tabs([
                Tab::make('Identitas')->id('identitas')->columns(2)->schema([
                    TextInput::make('name')->label('Nama resmi')->required()->maxLength(255)->columnSpanFull(),
                    TextInput::make('short_name')->label('Nama singkat')->maxLength(255),
                    TextInput::make('english_name')->label('Nama bahasa Inggris')->maxLength(255),
                    TextInput::make('tagline')->label('Moto')->maxLength(255),
                    TextInput::make('founded_year')->label('Tahun cabang berdiri')->integer()->minValue(1973)->maxValue(2200),
                    Textarea::make('coverage_area')->label('Wilayah cakupan')->rows(2)->maxLength(1000)->columnSpanFull(),
                    Uploads::image('logo_path', 'branding', 600)->label('Logo khusus cabang')->columnSpanFull(),
                ]),
                Tab::make('Beranda')->id('beranda')->schema([
                    Uploads::image('hero_image_path', 'hero', 2400)
                        ->label('Foto beranda')
                        ->helperText('Foto mendatar, minimal selebar 1600 piksel. Bila kosong, dipakai foto Gunung Slamet bawaan.'),
                    TextInput::make('hero_credit')
                        ->label('Kredit foto')
                        ->helperText('Nama pemotret dan lisensinya. Tampil di bagian bawah web.')
                        ->maxLength(255),
                    TextInput::make('hero_title')->label('Judul beranda')->helperText('Bila kosong, dipakai nama resmi cabang.')->maxLength(80),
                    Textarea::make('hero_subtitle')->label('Kalimat di bawah judul')->rows(2)->maxLength(200),
                ]),
                Tab::make('Kontak')->id('kontak')->columns(2)->schema([
                    Textarea::make('address')->label('Alamat sekretariat')->rows(2)->maxLength(1000)->columnSpanFull(),
                    TextInput::make('postal_code')->label('Kode pos')->maxLength(10),
                    self::link('maps_url', 'Tautan Google Maps'),
                    TextInput::make('email')->label('Email')->email()->maxLength(255),
                    self::phone('phone', 'Telepon'),
                    self::phone('whatsapp', 'WhatsApp'),
                    TextInput::make('service_hours')->label('Jam layanan')->maxLength(255),
                    TextInput::make('contact_person_name')->label('Nama narahubung')->maxLength(255),
                    self::phone('contact_person_phone', 'Nomor narahubung'),
                    Toggle::make('show_contact_person')
                        ->label('Tampilkan narahubung di web')
                        ->helperText('Aktifkan hanya bila yang bersangkutan setuju nomornya terlihat umum.')
                        ->columnSpanFull(),
                ]),
                Tab::make('Tautan')->id('tautan')->columns(2)->schema([
                    self::link('directory_url', 'Direktori anggota')
                        ->helperText('Alamat daftar anggota cabang di direktoripdpi.com. Bila kosong, tombol dan kotak cari direktori disembunyikan.')
                        ->columnSpanFull(),
                    self::link('membership_url', 'Halaman keanggotaan')->columnSpanFull(),
                    self::link('instagram_url', 'Instagram'),
                    self::link('facebook_url', 'Facebook'),
                    self::link('youtube_url', 'YouTube'),
                    self::link('x_url', 'X'),
                ]),
                Tab::make('Ketua')->id('ketua')->schema([
                    TextInput::make('chairman_name')->label('Nama dan gelar ketua')->maxLength(255),
                    Uploads::image('chairman_photo_path', 'chairman', 1200)
                        ->label('Foto ketua')
                        ->helperText('JPG, PNG, atau WebP, paling besar 10 MB. Foto tegak paling pas. Bila latarnya sudah dibuang (PNG atau WebP tembus pandang), web memasang latar senja.'),
                    Toggle::make('popup_enabled')
                        ->label('Tampilkan popup sambutan')
                        ->helperText('Muncul setiap web dibuka, berisi foto ketua dan teks di bawah ini.'),
                    Textarea::make('popup_text')
                        ->label('Teks popup')
                        ->helperText('Sambutan singkat, paling banyak 400 huruf. Bila kosong, popup tidak muncul.')
                        ->rows(5)
                        ->maxLength(400),
                    TextInput::make('chairman_greeting_title')->label('Judul sambutan')->maxLength(255),
                    Textarea::make('chairman_greeting')->label('Isi sambutan')->rows(8)->maxLength(5000),
                    Textarea::make('chairman_quote')->label('Kutipan')->rows(3)->maxLength(500),
                ]),
                Tab::make('Profil')->id('profil')->schema([
                    Textarea::make('history')->label('Sejarah cabang')->rows(8)->maxLength(10000),
                    Textarea::make('vision')->label('Visi')->rows(3)->maxLength(1000),
                    Repeater::make('mission')
                        ->label('Misi')
                        ->addActionLabel('Tambah misi')
                        ->defaultItems(0)
                        ->simple(Textarea::make('item')->label('Misi')->rows(2)->required()->maxLength(500)),
                ]),
                Tab::make('Mars')->id('mars')->schema([
                    Uploads::audio('mars_audio_path', 'mars')->label('Audio Mars PDPI'),
                    Uploads::publicPdf('mars_score_path', 'mars')->label('Partitur'),
                ]),
            ]),
        ]);
    }

    public function content(Schema $schema): Schema
    {
        return $schema->components([
            Form::make([EmbeddedSchema::make('form')])
                ->id('form')
                ->livewireSubmitHandler('save')
                ->footer([
                    Actions::make([
                        Action::make('save')->label('Simpan')->submit('save')->keyBindings(['mod+s']),
                    ]),
                ]),
        ]);
    }

    public function save(): void
    {
        $settings = SiteSetting::current();
        $state = $this->form->getState();

        // Daftar disimpan berurutan, tanpa kunci acak milik formulir.
        if (isset($state['mission'])) {
            $state['mission'] = array_values($state['mission']);
        }

        $settings->update($state);

        Notification::make()->success()->title('Pengaturan tersimpan')->send();
    }

    private static function link(string $name, string $label): TextInput
    {
        return TextInput::make($name)->label($label)->url()->rule('url:http,https')->maxLength(2048);
    }

    private static function phone(string $name, string $label): TextInput
    {
        return TextInput::make($name)->label($label)->tel()->maxLength(30);
    }
}
