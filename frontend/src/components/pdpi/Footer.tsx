import { Link } from "react-router-dom";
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

const tautan = "text-soga-pucat underline-offset-4 hover:text-white hover:underline";

export function Footer() {
  const name = useSiteName();
  const settings = useSettings().data;
  const socials = socialNames.flatMap((social) => {
    const href = settings?.social[social.key];
    return href ? [{ ...social, href }] : [];
  });
  const channels = contactChannels(settings);

  return (
    <footer className="di-gelap bg-wulung text-white">
      <div className="wadah py-12 lg:py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-judul text-2xl font-extrabold">{name}</p>
            <ul className="mt-4 space-y-3">
              {channels.map((channel) => (
                <li key={channel.key} className="flex items-start gap-3">
                  <channel.icon size={18} className="mt-1 shrink-0 text-kunyit" aria-hidden />
                  {channel.href ? (
                    <SmartLink href={channel.href} className={`${tautan} [overflow-wrap:anywhere]`}>
                      {channel.value}
                    </SmartLink>
                  ) : (
                    <span className="text-soga-pucat">{channel.value}</span>
                  )}
                </li>
              ))}
            </ul>
            <SmartLink href="/kontak" className="tombol tombol-kunyit mt-6">
              Kirim pesan ke sekretariat
            </SmartLink>
          </div>

          <nav aria-label="Peta halaman">
            <p className="font-judul text-lg font-bold">Halaman</p>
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
            <p className="font-judul text-lg font-bold">Dokumen</p>
            <ul className="mt-4 space-y-2">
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
                <p className="mt-7 font-judul text-lg font-bold">Media sosial</p>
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

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/18 pt-5 text-sm">
          <p className="text-white/72">
            © {new Date().getFullYear()} {name}
          </p>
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
