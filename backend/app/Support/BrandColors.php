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
        'soga' => [11, 67, 25],
        'soga-tua' => [12, 77, 15],
        'soga-pucat' => [17, 60, 88],
        'wulung' => [237, 33, 12],
        'wulung-terang' => [234, 24, 24],
        'wedelan' => [220, 59, 30],
        'wedelan-pucat' => [222, 44, 92],
        'kunyit' => [44, 91, 50],
        'kunyit-muda' => [47, 94, 86],
        'kunyit-tua' => [41, 100, 18],
        'mori' => [60, 20, 98],
        'abu' => [220, 21, 95],
        'redup' => [233, 15, 35],
        'garis' => [229, 17, 87],
    ];

    /**
     * Turunan biru wedelan untuk tombol dan tautan Filament; tingkat 600 sama dengan web.
     *
     * @return array<int, string>
     */
    public static function primary(): array
    {
        return [
            50 => self::token('wedelan-pucat'),
            100 => self::hex(221, 46, 86),
            200 => self::hex(220, 48, 76),
            300 => self::hex(220, 50, 64),
            400 => self::hex(220, 52, 50),
            500 => self::hex(220, 57, 36),
            600 => self::token('wedelan'),
            700 => self::hex(220, 60, 25),
            800 => self::hex(220, 60, 20),
            900 => self::hex(221, 58, 15),
            950 => self::hex(224, 55, 9),
        ];
    }

    /**
     * Netral: putih mori untuk latar, abu untuk garis, wulung untuk teks dan mode gelap.
     *
     * @return array<int, string>
     */
    public static function gray(): array
    {
        return [
            50 => self::token('mori'),
            100 => self::token('abu'),
            200 => self::token('garis'),
            300 => self::hex(229, 14, 74),
            400 => self::hex(233, 12, 58),
            500 => self::token('redup'),
            600 => self::hex(233, 18, 29),
            700 => self::token('wulung-terang'),
            800 => self::hex(236, 28, 18),
            900 => self::token('wulung'),
            950 => self::hex(238, 38, 8),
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
