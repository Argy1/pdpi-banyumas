<?php

namespace Tests\Unit;

use App\Support\BrandColors;
use PHPUnit\Framework\TestCase;

class BrandColorsTest extends TestCase
{
    private const WEBSITE_CSS = __DIR__.'/../../../frontend/src/index.css';

    private const PANEL_CSS = __DIR__.'/../../public/css/pdpi-panel.css';

    /** @return array<string, array{int, int, int}> */
    private function websiteTokens(): array
    {
        $css = (string) file_get_contents(self::WEBSITE_CSS);
        preg_match_all('/--([a-z-]+):\s*(\d+)\s+(\d+)%\s+(\d+)%/', $css, $matches, PREG_SET_ORDER);
        $tokens = [];

        foreach ($matches as [, $name, $h, $s, $l]) {
            $tokens[$name] ??= [(int) $h, (int) $s, (int) $l];
        }

        return $tokens;
    }

    private function panelCss(): string
    {
        return (string) file_get_contents(self::PANEL_CSS);
    }

    public function test_token_warna_sama_dengan_web_publik(): void
    {
        $website = $this->websiteTokens();

        foreach (BrandColors::TOKENS as $name => $value) {
            $this->assertSame($website[$name] ?? null, $value, "Token {$name} berbeda dari web publik.");
        }
    }

    public function test_css_panel_memakai_token_yang_sama(): void
    {
        foreach (BrandColors::TOKENS as $name => [$h, $s, $l]) {
            $this->assertStringContainsString("--pdpi-{$name}: hsl({$h} {$s}% {$l}%);", $this->panelCss());
        }
    }

    public function test_css_panel_tidak_memakai_warna_lepas(): void
    {
        // Warna selain putih dan hitam transparan harus lewat token.
        preg_match_all('/#[0-9a-fA-F]{3,8}\b|rgb\((?!255 255 255|0 0 0)[^)]*\)/', $this->panelCss(), $matches);

        $this->assertSame([], array_values(array_diff($matches[0], ['#0000'])));
    }

    public function test_ubah_hsl_ke_hex(): void
    {
        $this->assertSame('#0e1d34', BrandColors::token('navy'));
        $this->assertSame('#208873', BrandColors::token('teal'));
        $this->assertSame('#f7f5f3', BrandColors::token('ivory'));
    }

    public function test_teks_putih_terbaca_di_warna_tombol(): void
    {
        // Filament baru memakai teal tua untuk tombol bila kontrasnya cukup (WCAG AA 4,5:1);
        // bila tidak, ia jatuh ke hijau mint.
        foreach ([500, 600] as $shade) {
            $this->assertGreaterThanOrEqual(4.5, $this->contrastWithWhite(BrandColors::primary()[$shade]), "Tingkat {$shade}");
        }
    }

    private function contrastWithWhite(string $hex): float
    {
        [$r, $g, $b] = array_map(function (string $pair): float {
            $value = hexdec($pair) / 255;

            return $value <= 0.03928 ? $value / 12.92 : (($value + 0.055) / 1.055) ** 2.4;
        }, str_split(ltrim($hex, '#'), 2));

        return 1.05 / (0.2126 * $r + 0.7152 * $g + 0.0722 * $b + 0.05);
    }
}
