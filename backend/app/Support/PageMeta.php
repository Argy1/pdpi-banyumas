<?php

namespace App\Support;

use App\Models\Event;
use App\Models\News;
use App\Models\SiteSetting;

/** Judul dan keterangan tiap alamat web publik, dipakai mesin pencari dan pratinjau tautan. */
class PageMeta
{
    /** Halaman tetap: alamat => [judul, keterangan]. `:name` diganti nama cabang. */
    public const PAGES = [
        '' => [null, 'Website resmi :name: organisasi, kepengurusan, kegiatan, berita, dan dokumen.'],
        'tentang' => ['Tentang Kami', 'Profil :name.'],
        'tentang/sejarah' => ['Sejarah', 'Perjalanan organisasi :name.'],
        'tentang/visi-misi' => ['Visi dan Misi', 'Visi dan misi :name.'],
        'tentang/ad-art' => ['AD/ART', 'Anggaran Dasar dan Anggaran Rumah Tangga organisasi.'],
        'tentang/mars' => ['Mars PDPI', 'Lirik dan lagu Mars PDPI.'],
        'pengurus' => ['Pengurus', 'Susunan pengurus :name.'],
        'anggota-muda' => ['Anggota Muda', 'Anggota muda :name.'],
        'program' => ['Program Kerja', 'Program kerja :name.'],
        'event' => ['Agenda', 'Agenda kegiatan :name.'],
        'berita' => ['Berita', 'Kabar terbaru :name.'],
        'galeri' => ['Galeri', 'Dokumentasi kegiatan :name.'],
        'dokumen' => ['Dokumen', 'Dokumen resmi :name.'],
        'kontak' => ['Kontak', 'Alamat dan kontak sekretariat :name.'],
    ];

    /** Alamat lain yang menampilkan halaman yang sama. */
    private const ALIASES = ['beranda' => '', 'mars-pdpi' => 'tentang/mars'];

    /**
     * @return array{status: int, title: string, description: string, path: string, image: string, type: string}
     */
    public static function for(string $path, SiteSetting $site): array
    {
        $path = trim($path, '/');
        $path = self::ALIASES[$path] ?? $path;
        $meta = [
            'status' => 200,
            'path' => $path,
            'image' => PublicData::fileUrl($site->logo_path) ?? '/logo-pdpi-hd.png',
            'type' => 'website',
        ];

        if (isset(self::PAGES[$path])) {
            [$title, $description] = self::PAGES[$path];

            return [
                ...$meta,
                'title' => $title ? "{$title} | {$site->name}" : $site->name,
                'description' => str_replace(':name', $site->name, $description),
            ];
        }

        if ($item = self::detail($path)) {
            return [
                ...$meta,
                'title' => "{$item['title']} | {$site->name}",
                'description' => $item['description'],
                'image' => $item['image'] ?? $meta['image'],
                'type' => 'article',
            ];
        }

        return [
            ...$meta,
            'status' => 404,
            'title' => "Halaman tidak ditemukan | {$site->name}",
            'description' => "Halaman yang dicari tidak ada di website {$site->name}.",
        ];
    }

    /** @return array{title: string, description: string, image: ?string}|null */
    private static function detail(string $path): ?array
    {
        if (! preg_match('#^(berita|event)/([^/]+)$#', $path, $match)) {
            return null;
        }

        [, $section, $slug] = $match;

        if ($section === 'berita') {
            $news = News::query()->published()->where('slug', $slug)->first();

            if (! $news) {
                return null;
            }

            $data = PublicData::news($news);

            return ['title' => $news->title, 'description' => $data['excerpt'], 'image' => $data['coverUrl']];
        }

        $event = Event::query()->published()->where('slug', $slug)->first();

        if (! $event) {
            return null;
        }

        return [
            'title' => $event->title,
            'description' => str((string) $event->description)->stripTags()->squish()->limit(160)->toString()
                ?: collect([$event->category->getLabel(), $event->starts_at->translatedFormat('j F Y'), $event->city])->filter()->join(', '),
            'image' => PublicData::fileUrl($event->poster_path),
        ];
    }
}
