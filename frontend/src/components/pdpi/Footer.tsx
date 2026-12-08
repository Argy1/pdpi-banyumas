import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { KreditFoto } from "@/components/pdpi/FotoLatar";
import { Merek } from "@/components/pdpi/Navbar";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { useSettings, useSiteName } from "@/hooks/use-api";
import { contactChannels } from "@/lib/contact";
import { menu } from "@/lib/menu";

const socialNames = [
  { key: "instagram", name: "Instagram" },
  { key: "facebook", name: "Facebook" },
  { key: "youtube", name: "YouTube" },
  { key: "x", name: "X" },
] as const;

const docLinks = [
  { label: "Pedoman klinis", href: "/dokumen?category=klinis" },
  { label: "Tata kelola", href: "/dokumen?category=tata-kelola" },
  { label: "Laporan", href: "/dokumen?category=laporan" },
];

const tautan = "text-langit underline-offset-4 hover:text-white hover:underline";

export function Footer() {
  const name = useSiteName();
  const settings = useSettings().data;
  const socials = socialNames.flatMap((social) => {
    const href = settings?.social[social.key];
    return href ? [{ ...social, href }] : [];
  });
  const channels = contactChannels(settings);
  const keluar = [
    ...(settings?.directoryUrl ? [{ label: "Direktori anggota", href: settings.directoryUrl }] : []),
    ...(settings?.membershipUrl ? [{ label: "Keanggotaan", href: settings.membershipUrl }] : []),
  ];

  return (
    <footer className="di-gelap bg-malam text-white">
      <div className="wadah py-12 lg:py-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Merek />
            <ul className="mt-5 space-y-2.5">
              {channels.map((channel) => (
                <li key={channel.key} className="flex items-start gap-3">
                  <channel.icon size={18} className="mt-1 shrink-0 text-senja" aria-hidden />
                  {channel.href ? (
                    <SmartLink href={channel.href} className={`${tautan} [overflow-wrap:anywhere]`}>
                      {channel.value}
                    </SmartLink>
                  ) : (
                    <span className="text-langit">{channel.value}</span>
                  )}
                </li>
              ))}
            </ul>
            <SmartLink href="/kontak" className="tombol tombol-senja mt-6">
              Kirim pesan ke sekretariat
            </SmartLink>
          </div>

          <nav aria-label="Peta halaman">
            <p className="font-judul text-lg font-extrabold">Halaman</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 md:grid-cols-1">
              {menu.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={tautan}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/galeri" className={tautan}>
                  Galeri
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <p className="font-judul text-lg font-extrabold">Tautan</p>
            <ul className="mt-4 space-y-2">
              {keluar.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className={`${tautan} inline-flex items-center gap-1.5`}>
                    {link.label}
                    <ArrowUpRight size={15} aria-hidden />
                  </a>
                </li>
              ))}
              {docLinks.map((link) => (
                <li key={link.href}>
                  <SmartLink href={link.href} className={tautan}>
                    {link.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
            {socials.length ? (
              <>
                <p className="mt-7 font-judul text-lg font-extrabold">Media sosial</p>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                  {socials.map((social) => (
                    <li key={social.key}>
                      <a href={social.href} target="_blank" rel="noopener noreferrer" className={tautan}>
                        {social.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-start justify-between gap-3 border-t border-white/18 pt-5 text-[0.84rem] text-white/72">
          <p>
            © {new Date().getFullYear()} {name}
          </p>
          <KreditFoto />
          {/* Peta situs dibuat Laravel; di versi demo diganti pintu ke panel admin tiruan. */}
          {import.meta.env.VITE_DEMO === "1" ? (
            <SmartLink href="/admin" className={`${tautan} font-bold`}>
              Panel Admin (demo)
            </SmartLink>
          ) : (
            <a href="/sitemap.xml" className={tautan}>
              Peta Situs
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
