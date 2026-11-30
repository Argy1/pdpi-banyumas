<?php

namespace App\Support;

/**
 * Warna panel admin, disalin dari web publik (frontend/src/index.css).
 * Test `BrandColorsTest` gagal bila keduanya berbeda.
 */
class BrandColors
{
    /** Token web publik: [hue, saturasi %, terang %]. */
    public const TOKENS = [
        'foreground' => [217, 60, 10],
        'navy' => [217, 58, 13],
        'navy-light' => [217, 48, 20],
        'navy-dark' => [220, 65, 7],
        'navy-surface' => [217, 50, 16],
        'teal' => [168, 62, 33],
        'teal-light' => [168, 52, 43],
        'teal-bright' => [168, 70, 48],
        'teal-muted' => [168, 30, 84],
        'teal-subtle' => [168, 40, 94],
        'gold' => [40, 68, 48],
        'gold-light' => [40, 80, 65],
        'ivory' => [40, 18, 96],
        'ivory-warm' => [38, 22, 91],
        'ivory-deep' => [35, 18, 86],
        'slate' => [215, 22, 42],
        'slate-light' => [215, 15, 58],
        'slate-dark' => [215, 28, 26],
    ];

    /**
     * Turunan teal untuk tombol dan tautan Filament. Tingkat 500 dan 600 sedikit lebih tua
     * daripada teal web agar teks putih di atasnya terbaca; 600 sama dengan ujung gradasi
     * tombol di web publik. Tanpa ini Filament memilih latar hijau mint.
     *
     * @return array<int, string>
     */
    public static function primary(): array
    {
        return [
            50 => self::token('teal-subtle'),
            100 => self::hex(168, 38, 89),
            200 => self::token('teal-muted'),
            300 => self::hex(168, 45, 65),
            400 => self::token('teal-light'),
            500 => self::hex(168, 62, 31),
            600 => self::hex(168, 62, 30),
            700 => self::hex(168, 62, 25),
            800 => self::hex(168, 62, 20),
            900 => self::hex(168, 62, 15),
            950 => self::hex(168, 62, 9),
        ];
    }

    /**
     * Netral: ivory hangat untuk latar dan garis, slate untuk teks, navy untuk mode gelap.
     *
     * @return array<int, string>
     */
    public static function gray(): array
    {
        return [
            50 => self::token('ivory'),
            100 => self::token('ivory-warm'),
            200 => self::token('ivory-deep'),
            300 => self::hex(215, 15, 74),
            400 => self::token('slate-light'),
            500 => self::token('slate'),
            600 => self::hex(215, 25, 34),
            700 => self::token('slate-dark'),
            800 => self::token('navy-surface'),
            900 => self::token('navy'),
            950 => self::token('navy-dark'),
        ];
    }

    public static function token(string $name): string
    {
        return self::hex(...self::TOKENS[$name]);
    }

    public static function hex(int $hue, int $saturation, int $lightness): string
    {
        $s = $saturation / 100;
        $l = $lightness / 100;
        $a = $s * min($l, 1 - $l);

        $channel = function (int $n) use ($hue, $l, $a): int {
            $k = fmod($n + $hue / 30, 12);

            return (int) round(255 * ($l - $a * max(-1, min($k - 3, 9 - $k, 1))));
        };

        return sprintf('#%02x%02x%02x', $channel(0), $channel(8), $channel(4));
    }
}
