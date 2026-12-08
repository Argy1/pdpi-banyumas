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
      // Warna diambil dari foto beranda; nilainya di src/index.css.
      colors: {
        malam: { DEFAULT: warna("malam"), terang: warna("malam-terang") },
        slamet: { DEFAULT: warna("slamet"), pucat: warna("slamet-pucat") },
        senja: { DEFAULT: warna("senja"), muda: warna("senja-muda"), pucat: warna("senja-pucat"), tua: warna("senja-tua") },
        langit: warna("langit"),
        dasar: warna("dasar"),
        kabut: warna("kabut"),
        redup: warna("redup"),
        garis: warna("garis"),
        merah: warna("merah"),
        // Dipakai komponen dialog bawaan shadcn.
        background: warna("dasar"),
        foreground: warna("malam"),
        border: warna("garis"),
        ring: warna("slamet"),
        accent: { DEFAULT: warna("kabut"), foreground: warna("malam") },
        muted: { DEFAULT: warna("kabut"), foreground: warna("redup") },
      },
      fontFamily: {
        judul: ["'Schibsted Grotesk'", "system-ui", "sans-serif"],
        isi: ["'Schibsted Grotesk'", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
