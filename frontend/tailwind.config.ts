import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const warna = (nama: string) => `hsl(var(--${nama}))`;

export default {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Nilai di luar skala bawaan Tailwind yang dipakai desain ini.
      opacity: Object.fromEntries(
        [4, 6, 7, 8, 9, 12, 14, 16, 18, 22, 24, 26, 38, 52, 58, 66, 72, 78, 82, 94, 97].map((n) => [String(n), String(n / 100)]),
      ),
      // Warna kain batik Banyumasan; nilainya di src/index.css.
      colors: {
        soga: { DEFAULT: warna("soga"), tua: warna("soga-tua"), pucat: warna("soga-pucat") },
        wulung: { DEFAULT: warna("wulung"), terang: warna("wulung-terang") },
        wedelan: { DEFAULT: warna("wedelan"), pucat: warna("wedelan-pucat") },
        kunyit: { DEFAULT: warna("kunyit"), muda: warna("kunyit-muda"), tua: warna("kunyit-tua") },
        mori: warna("mori"),
        abu: warna("abu"),
        redup: warna("redup"),
        garis: warna("garis"),
        merah: warna("merah"),
        // Dipakai komponen dialog bawaan shadcn.
        background: warna("mori"),
        foreground: warna("wulung"),
        border: warna("garis"),
        ring: warna("wedelan"),
        accent: { DEFAULT: warna("abu"), foreground: warna("wulung") },
        muted: { DEFAULT: warna("abu"), foreground: warna("redup") },
      },
      fontFamily: {
        judul: ["'Bricolage Grotesque'", "system-ui", "sans-serif"],
        isi: ["'Atkinson Hyperlegible'", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
