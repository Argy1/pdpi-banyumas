import { useEffect, useState } from "react";
import * as Lembar from "@radix-ui/react-dialog";
import { ArrowRight, CalendarDays, FileText, Menu, UserRound, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Rimpang } from "@/components/pdpi/Motif";
import { useSettings, useSiteName } from "@/hooks/use-api";
import { bagianAktif, menu } from "@/lib/menu";

function Merek() {
  const name = useSiteName();
  const logo = useSettings().data?.logoUrl ?? "/logo-pdpi.webp";

  return (
    <Link to="/" className="flex min-w-0 items-center gap-3.5 rounded-xl">
      <img src={logo} alt="Logo PDPI" className="h-14 w-14 shrink-0 rounded-full bg-white object-contain p-0.5 lg:h-[3.9rem] lg:w-[3.9rem]" />
      <span className="min-w-0">
        <span className="block font-judul text-xl font-extrabold leading-tight">{name}</span>
        <span className="mt-1 block text-[0.8rem] leading-snug text-soga-pucat">Perhimpunan Dokter Paru Indonesia</span>
      </span>
    </Link>
  );
}

function DaftarMenu({ onPilih }: { onPilih?: () => void }) {
  const { pathname } = useLocation();
  const keanggotaan = useSettings().data?.membershipUrl;

  return (
    <>
      <ul className="space-y-0.5">
        {menu.map((item) => {
          const aktif = bagianAktif(item, pathname);
          return (
            <li key={item.to}>
              <Link
                to={item.to}
                onClick={onPilih}
                aria-current={pathname === item.to ? "page" : undefined}
                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 font-judul text-[1.6rem] font-bold leading-none transition-colors ${
                  aktif ? "bg-kunyit text-wulung" : "text-white hover:bg-soga-tua"
                }`}
              >
                {item.label}
                {aktif ? <ArrowRight size={22} strokeWidth={2.6} aria-hidden /> : null}
              </Link>
              {item.children && aktif ? (
                <ul className="mb-1 mt-1 space-y-0.5 pl-3">
                  {item.children.map((child) => {
                    const dibuka = pathname === child.to || (child.to === "/mars-pdpi" && pathname === "/tentang/mars");
                    return (
                      <li key={child.to}>
                        <Link
                          to={child.to}
                          onClick={onPilih}
                          aria-current={dibuka ? "page" : undefined}
                          className={`block rounded-lg px-3.5 py-1.5 text-[0.95rem] font-bold transition-colors ${
                            dibuka ? "bg-white text-wulung" : "text-soga-pucat hover:bg-soga-tua hover:text-white"
                          }`}
                        >
                          {child.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </li>
          );
        })}
      </ul>
      {keanggotaan ? (
        <a href={keanggotaan} target="_blank" rel="noopener noreferrer" className="tombol tombol-terang mt-4 w-full">
          Keanggotaan
        </a>
      ) : null}
    </>
  );
}

const bawah = [
  { label: "Agenda", to: "/event", icon: CalendarDays },
  { label: "Dokumen", to: "/dokumen", icon: FileText },
  { label: "Pengurus", to: "/pengurus", icon: UserRound },
];

const kelasBawah = "flex min-h-[3.4rem] flex-col items-center justify-center gap-0.5 rounded-xl text-[0.8rem]";

/** Navigasi: kepala kain di kiri pada layar lebar; pita atas dan bilah bawah pada ponsel. */
export function Navbar() {
  const { pathname } = useLocation();
  const [terbuka, setTerbuka] = useState(false);

  useEffect(() => setTerbuka(false), [pathname]);

  return (
    <>
      <aside className="di-gelap fixed inset-y-0 left-0 z-30 hidden w-[19rem] flex-col overflow-y-auto bg-soga text-white lg:flex">
        <div className="px-6 pb-5 pt-7">
          <Merek />
        </div>
        <nav aria-label="Menu utama" className="px-3.5 pb-4">
          <DaftarMenu />
        </nav>
        <Rimpang className="mt-auto min-h-[11rem] w-full flex-1" />
      </aside>
      <div className="tumpal-tegak pointer-events-none fixed inset-y-0 left-[19rem] z-30 hidden lg:block" aria-hidden="true" />

      <header className="di-gelap relative overflow-hidden bg-soga text-white lg:hidden">
        <Rimpang className="absolute inset-y-0 right-0 h-full w-3/5 opacity-24" />
        <div className="relative px-5 py-5">
          <Merek />
        </div>
      </header>
      <div className="tumpal-datar lg:hidden" aria-hidden="true" />

      <Lembar.Root open={terbuka} onOpenChange={setTerbuka}>
        <nav aria-label="Menu ponsel" className="di-gelap fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 gap-1 bg-wulung px-2 py-2 text-white lg:hidden">
          {bawah.map(({ label, to, icon: Icon }) => {
            const aktif = bagianAktif({ label, to: to as `/${string}` }, pathname);
            return (
              <Link key={to} to={to} aria-current={pathname === to ? "page" : undefined} className={`${kelasBawah} ${aktif ? "bg-kunyit font-bold text-wulung" : ""}`}>
                <Icon size={21} aria-hidden />
                {label}
              </Link>
            );
          })}
          <Lembar.Trigger className={kelasBawah}>
            <Menu size={21} aria-hidden />
            Menu
          </Lembar.Trigger>
        </nav>

        <Lembar.Portal>
          <Lembar.Overlay className="fixed inset-0 z-50 bg-wulung/58 lg:hidden" />
          <Lembar.Content
            aria-describedby={undefined}
            className="di-gelap fixed inset-x-0 bottom-0 z-50 max-h-[88dvh] overflow-y-auto rounded-t-3xl bg-soga p-4 pb-6 text-white lg:hidden"
          >
            <div className="mb-3 flex items-center justify-between px-3.5">
              <Lembar.Title className="font-judul text-lg font-bold text-soga-pucat">Menu</Lembar.Title>
              <Lembar.Close className="rounded-full p-2 hover:bg-soga-tua" aria-label="Tutup menu">
                <X size={22} aria-hidden />
              </Lembar.Close>
            </div>
            <nav aria-label="Semua halaman">
              <DaftarMenu onPilih={() => setTerbuka(false)} />
            </nav>
          </Lembar.Content>
        </Lembar.Portal>
      </Lembar.Root>
    </>
  );
}
