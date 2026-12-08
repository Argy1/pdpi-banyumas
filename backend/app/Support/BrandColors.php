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
        'malam' => [219, 47, 11],
        'malam-terang' => [217, 36, 22],
        'slamet' => [214, 46, 27],
        'slamet-pucat' => [213, 44, 92],
        'senja' => [23, 84, 59],
        'senja-muda' => [27, 92, 72],
        'senja-pucat' => [27, 92, 91],
        'senja-tua' => [19, 82, 36],
        'langit' => [214, 40, 83],
        'dasar' => [0, 0, 100],
        'kabut' => [213, 32, 95],
        'redup' => [217, 17, 38],
        'garis' => [214, 28, 87],
    ];

    /**
     * Turunan biru slamet untuk tombol dan tautan Filament; tingkat 600 sama dengan web.
     *
     * @return array<int, string>
     */
    public static function primary(): array
    {
        return [
            50 => self::token('slamet-pucat'),
            100 => self::hex(214, 44, 86),
            200 => self::hex(214, 45, 76),
            300 => self::hex(214, 44, 64),
            400 => self::hex(214, 44, 50),
            500 => self::hex(214, 45, 35),
            600 => self::token('slamet'),
            700 => self::hex(214, 47, 22),
            800 => self::hex(216, 47, 18),
            900 => self::hex(218, 47, 14),
            950 => self::hex(220, 50, 8),
        ];
    }

    /**
     * Netral: kabut untuk latar, garis untuk pemisah, malam untuk teks dan mode gelap.
     *
     * @return array<int, string>
     */
    public static function gray(): array
    {
        return [
            50 => self::hex(213, 32, 98),
            100 => self::token('kabut'),
            200 => self::token('garis'),
            300 => self::hex(214, 20, 74),
            400 => self::hex(216, 14, 58),
            500 => self::token('redup'),
            600 => self::hex(218, 22, 30),
            700 => self::token('malam-terang'),
            800 => self::hex(218, 40, 16),
            900 => self::token('malam'),
            950 => self::hex(220, 50, 7),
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
