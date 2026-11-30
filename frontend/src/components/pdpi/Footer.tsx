import { ArrowRight } from "lucide-react";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { useSettings, useSiteName } from "@/hooks/use-api";
import { contactChannels } from "@/lib/contact";

const quickLinks = [
  { label: "Beranda", href: "/" },
  { label: "Tentang", href: "/tentang" },
  { label: "Pengurus", href: "/pengurus" },
  { label: "Program", href: "/program" },
  { label: "Event", href: "/event" },
  { label: "Berita", href: "/berita" },
  { label: "Galeri", href: "/galeri" },
];

const docLinks = [
  { label: "Pedoman Klinis", href: "/dokumen?category=klinis" },
  { label: "Tata Kelola", href: "/dokumen?category=tata-kelola" },
  { label: "Laporan", href: "/dokumen?category=laporan" },
];

const socialNames = [
  { key: "instagram", name: "Instagram", short: "IG" },
  { key: "facebook", name: "Facebook", short: "FB" },
  { key: "youtube", name: "YouTube", short: "YT" },
  { key: "x", name: "X", short: "X" },
] as const;

export function Footer() {
  const name = useSiteName();
  const settings = useSettings().data;
  const socials = socialNames.flatMap((social) => {
    const href = settings?.social[social.key];
    return href ? [{ ...social, href }] : [];
  });
  const channels = contactChannels(settings);

  return (
    <footer className="relative overflow-hidden bg-navy-dark">
      <div className="divider-teal" />
      <div className="contour pointer-events-none absolute inset-0 opacity-16" />
      <div className="pointer-events-none absolute right-0 top-0 h-[320px] w-[320px] rounded-full bg-teal/10 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="mb-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-white/10 p-1 ring-1 ring-white/15">
                <img src={settings?.logoUrl ?? "/logo-pdpi.webp"} alt="Logo PDPI" className="h-full w-full rounded-full object-contain" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-white">{name}</p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/75">Perhimpunan Dokter Paru Indonesia</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/52">
              Organisasi profesi dokter paru yang berkomitmen pada layanan respirasi modern,
              pendidikan berkelanjutan, dan pengabdian masyarakat.
            </p>
            {socials.length ? (
              <div className="mt-4 flex gap-2">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/8 text-[11px] font-bold text-white/65 transition-all hover:border-teal/40 hover:bg-teal/20 hover:text-white"
                  >
                    {social.short}
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <div>
            <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
              <span className="h-px w-4 bg-teal" />
              Tautan Cepat
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <SmartLink href={link.href} className="animated-link text-sm text-white/52 transition-colors hover:text-teal-bright">
                    {link.label}
                  </SmartLink>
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
                  <SmartLink href={link.href} className="inline-flex items-center gap-1.5 text-sm text-white/52 transition-colors hover:text-teal-bright">
                    {link.label}
                    <ArrowRight size={10} className="opacity-60" />
                  </SmartLink>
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
              {channels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <li key={channel.key} className="flex items-start gap-2.5 text-sm text-white/52">
                    <Icon size={14} className="mt-0.5 shrink-0 text-teal-bright" aria-hidden />
                    {channel.href ? (
                      <SmartLink href={channel.href} className="transition-colors [overflow-wrap:anywhere] hover:text-teal-bright">
                        {channel.value}
                      </SmartLink>
                    ) : (
                      <span>{channel.value}</span>
                    )}
                  </li>
                );
              })}
              <li>
                <SmartLink href="/kontak" className="text-sm font-semibold text-teal-bright hover:text-white">
                  Kirim pesan ke sekretariat
                </SmartLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-white/35">© {new Date().getFullYear()} {name}. Semua hak dilindungi.</p>
          {/* Peta situs dibuat Laravel; di versi demo diganti pintu ke panel admin tiruan. */}
          {import.meta.env.VITE_DEMO === "1" ? (
            <SmartLink href="/admin" className="text-xs font-semibold text-white/66 transition-colors hover:text-white">
              Panel Admin (demo)
            </SmartLink>
          ) : (
            <a href="/sitemap.xml" className="text-xs text-white/35 transition-colors hover:text-white/65">
              Peta Situs
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
