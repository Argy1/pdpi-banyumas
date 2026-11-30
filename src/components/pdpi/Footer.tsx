import { ExternalLink, Mail, MapPin, Phone, Send } from "lucide-react";
import { FOOTER_POLICY_LINK, FOOTER_SITEMAP_LINK, FOOTER_TERMS_LINK } from "@/constants/pdpi-links";

const quickLinks = [
  { label: "Beranda", href: "/" },
  { label: "Tentang", href: "/tentang" },
  { label: "Pengurus", href: "/pengurus" },
  { label: "Program", href: "/program" },
  { label: "Event", href: "/event" },
  { label: "Berita", href: "/berita" },
];

const docLinks = [
  { label: "Pedoman Klinis", href: "/dokumen" },
  { label: "Formulir Anggota", href: "/dokumen" },
  { label: "Laporan Tahunan", href: "/dokumen" },
];

const socials = [
  { name: "Instagram", short: "IG", href: "https://www.klikpdpi.com" },
  { name: "Facebook", short: "FB", href: "https://www.klikpdpi.com" },
  { name: "YouTube", short: "YT", href: "https://www.klikpdpi.com" },
  { name: "X", short: "X", href: "https://www.klikpdpi.com" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-dark">
      <div className="divider-teal" />
      <div className="contour pointer-events-none absolute inset-0 opacity-16" />
      <div className="pointer-events-none absolute right-0 top-0 h-[320px] w-[320px] rounded-full bg-teal/10 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="mb-10 rounded-2xl border border-white/12 bg-white/6 p-5 backdrop-blur-sm sm:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-display text-xl font-bold text-white">Dapatkan update kegiatan resmi</p>
              <p className="mt-1 text-sm text-white/58">Ringkasan event, publikasi, dan agenda ilmiah terbaru PDPI Surakarta.</p>
            </div>
            <div className="flex w-full gap-2 md:w-auto">
              <input
                type="email"
                placeholder="Alamat email"
                className="w-full rounded-xl border border-white/16 bg-white/8 px-4 py-2.5 text-sm text-white placeholder:text-white/45 focus:border-teal/50 focus:outline-none md:w-64"
              />
              <button className="inline-flex items-center gap-1.5 rounded-xl bg-teal px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-teal-light">
                <Send size={14} />
                Kirim
              </button>
            </div>
          </div>
        </div>

        <div className="mb-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-white/10 p-1 ring-1 ring-white/15">
                <img src="/logo-pdpi-hd.png" alt="Logo PDPI" className="h-full w-full rounded-full object-contain" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-white">PDPI Cabang Surakarta</p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/75">Perhimpunan Dokter Paru Indonesia</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/52">
              Organisasi profesi dokter paru yang berkomitmen pada layanan respirasi modern,
              pendidikan berkelanjutan, dan pengabdian masyarakat di Surakarta.
            </p>
            <div className="mt-4 flex gap-2">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/8 text-[11px] font-bold text-white/65 transition-all hover:border-teal/40 hover:bg-teal/20 hover:text-white"
                  title={social.name}
                >
                  {social.short}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
              <span className="h-px w-4 bg-teal" />
              Tautan Cepat
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="animated-link text-sm text-white/52 transition-colors hover:text-teal-bright">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
              <span className="h-px w-4 bg-gold" />
              Dokumen
            </h4>
            <ul className="space-y-2.5">
              {docLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="inline-flex items-center gap-1.5 text-sm text-white/52 transition-colors hover:text-teal-bright">
                    {link.label}
                    <ExternalLink size={10} className="opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
              <span className="h-px w-4 bg-terra" />
              Kontak Sekretariat
            </h4>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-2.5 text-sm text-white/52">
                <MapPin size={14} className="mt-0.5 text-teal-bright" />
                KSM Pulmonologi dan Kedokteran Respirasi - RSUD Dr. Moewardi lantai 2
                <br />
                Jl. Kol. Sutarto No. 132 Surakarta
              </li>
              <li className="flex items-center gap-2.5 text-sm text-white/52">
                <Phone size={14} className="text-gold" />
                <a href="tel:+6285646750777" className="transition-colors hover:text-teal-bright">
                  085646750777
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-white/52">
                <Mail size={14} className="text-terra" />
                <a href="mailto:pdpijatim@gmail.com" className="break-all transition-colors hover:text-teal-bright">
                  pdpijatim@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-white/35">© {new Date().getFullYear()} PDPI Cabang Surakarta. Semua hak dilindungi.</p>
          <div className="flex items-center gap-4 text-xs text-white/35">
            <a href={FOOTER_POLICY_LINK} className="transition-colors hover:text-white/65">Kebijakan Privasi</a>
            <a href={FOOTER_TERMS_LINK} className="transition-colors hover:text-white/65">Syarat Layanan</a>
            <a href={FOOTER_SITEMAP_LINK} className="transition-colors hover:text-white/65">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
