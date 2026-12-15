<?php

namespace App\Http\Controllers;

use App\Models\Event;
use App\Models\News;
use App\Models\SiteSetting;
use App\Support\PageMeta;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\File;

/** Menyajikan web publik hasil build React beserta judul tiap halaman. */
class WebController extends Controller
{
    /** Awalan milik aplikasi. Alamat salah di bawahnya tidak boleh dijawab dengan web publik. */
    private const RESERVED = '#^(api|admin|filament|storage|livewire[^/]*)(/|$)#';

    /**
     * Sumber yang boleh dimuat web publik. Skrip hanya dari domain sendiri; huruf dari
     * Google Fonts; foto boleh dari situs HTTPS lain karena bisa dipakai di isi berita.
     * Menambah layanan luar (peta tertanam, video, analitik) berarti mengubah daftar ini.
     */
    private const CONTENT_POLICY = "default-src 'self'; script-src 'self'; "
        ."style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; "
        ."img-src 'self' data: https:; media-src 'self'; connect-src 'self'; "
        ."object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'";

    public function page(Request $request): Response
    {
        $path = trim($request->path(), '/');

        abort_if(preg_match(self::RESERVED, $path) === 1, 404);

        $template = config('web.template');

        abort_unless(File::exists($template), 503, 'Web publik belum dibangun. Jalankan "npm run pasang" di folder frontend.');

        $meta = PageMeta::for($path, SiteSetting::current());
        $tags = $this->tags($meta);

        $html = preg_replace_callback('#<!--meta-->.*?<!--/meta-->#s', fn (): string => $tags, File::get($template), 1);

        return response($html, $meta['status'])
            ->header('Content-Type', 'text/html; charset=UTF-8')
            ->header('Content-Security-Policy', self::CONTENT_POLICY);
    }

    public function sitemap(): Response
    {
        $entries = collect(array_keys(PageMeta::PAGES))
            ->map(fn (string $path): array => ['url' => $this->publicUrl($path), 'updated' => null])
            ->concat($this->entries(News::query()->published()->latest('published_at')->get(['slug', 'updated_at']), 'berita'))
            ->concat($this->entries(Event::query()->published()->latest('starts_at')->get(['slug', 'updated_at']), 'event'));

        $xml = $entries->map(fn (array $entry): string => '<url><loc>'.e($entry['url']).'</loc>'
            .($entry['updated'] ? '<lastmod>'.$entry['updated'].'</lastmod>' : '').'</url>')->join("\n");

        return response('<?xml version="1.0" encoding="UTF-8"?>'."\n"
            .'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'."\n{$xml}\n</urlset>\n")
            ->header('Content-Type', 'application/xml; charset=UTF-8');
    }

    /** @return Collection<int, array{url: string, updated: ?string}> */
    private function entries(Collection $items, string $section): Collection
    {
        return $items->toBase()->map(fn ($item): array => [
            'url' => $this->publicUrl("{$section}/{$item->slug}"),
            'updated' => $item->updated_at?->toDateString(),
        ]);
    }

    private function publicUrl(string $path): string
    {
        $base = config('web.public_url');

        return $base ? rtrim($base.'/'.ltrim($path, '/'), '/') : url($path);
    }

    /** @param array{title: string, description: string, path: string, image: string, type: string} $meta */
    private function tags(array $meta): string
    {
        $title = e($meta['title']);
        $description = e($meta['description']);
        $url = e($this->publicUrl($meta['path']));
        $image = e(url($meta['image']));

        return implode("\n    ", [
            "<title>{$title}</title>",
            "<meta name=\"description\" content=\"{$description}\" />",
            "<link rel=\"canonical\" href=\"{$url}\" />",
            "<meta property=\"og:type\" content=\"{$meta['type']}\" />",
            "<meta property=\"og:title\" content=\"{$title}\" />",
            "<meta property=\"og:description\" content=\"{$description}\" />",
            "<meta property=\"og:url\" content=\"{$url}\" />",
            "<meta property=\"og:image\" content=\"{$image}\" />",
            '<meta property="og:locale" content="id_ID" />',
            '<meta name="twitter:card" content="summary" />',
        ]);
    }
}
