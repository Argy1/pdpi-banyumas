<?php

namespace Database\Seeders;

use App\Models\SiteSetting;
use Illuminate\Database\Seeder;

/**
 * Isi yang berlaku nasional dan memang terbuka untuk umum. Data khusus cabang
 * (nama pengurus, kontak) tidak ada di sini; masukkan dengan `php artisan cabang:impor`.
 */
class ReferenceSeeder extends Seeder
{
    public function run(): void
    {
        $settings = SiteSetting::current();

        $defaults = [
            'short_name' => 'PDPI Banyumas',
            'english_name' => 'Indonesian Society of Respirology (ISR)',
            'tagline' => 'Professional • Dignity • Proactive • Integrity',
            'vision' => 'Menjadi organisasi profesi dokter paru yang profesional, berintegritas dan terdepan dalam mendukung pencapaian kesehatan paru masyarakat Indonesia setinggi-tingginya.',
            'mission' => [
                'Melaksanakan kegiatan pendidikan berkelanjutan, penelitian dan pengabdian masyarakat di bidang kesehatan paru sesuai perkembangan teknologi kesehatan.',
                'Melaksanakan standarisasi kompetensi yang berkesinambungan bagi dokter paru di Indonesia.',
                'Meningkatkan rasa kebanggaan terhadap organisasi profesi, hubungan kekeluargaan dan kesejahteraan anggota perhimpunan dokter paru.',
                'Meningkatkan kerjasama dengan institusi nasional dan internasional dalam peningkatan kesehatan paru.',
                'Menjalankan peran aktif dalam sistem Jaminan Kesehatan Nasional khususnya terkait kesehatan paru dan pernapasan.',
            ],
        ];

        // Hanya mengisi yang kosong, supaya perubahan dari panel admin tidak tertimpa.
        foreach ($defaults as $key => $value) {
            if (blank($settings->{$key})) {
                $settings->{$key} = $value;
            }
        }

        $settings->save();
    }
}
