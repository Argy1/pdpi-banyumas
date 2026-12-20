import { useEffect, useState } from "react";
import * as Lembar from "@radix-ui/react-dialog";
import { ArrowUpRight, ChevronDown, LockKeyhole, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useSettings, useSiteName } from "@/hooks/use-api";
import { bagianAktif, menu, type MenuItem } from "@/lib/menu";

const luar = { target: "_blank", rel: "noopener noreferrer" };

/** Panel admin ada di luar aplikasi React (Laravel), jadi ditautkan dengan <a> biasa, bukan <Link>. */
const MASUK = "/login";
const KETERANGAN_MASUK = "Masuk ke panel admin";

export function Merek() {
  const name = useSiteName();
  const settings = useSettings().data;

  return (
    <Link to="/" className="flex min-w-0 items-center gap-3 rounded-xl xl:shrink-0 xl:whitespace-nowrap">
      <img
        src={settings?.logoUrl ?? "/logo-pdpi.webp"}
        alt="Logo PDPI"
        className="h-11 w-11 shrink-0 rounded-full bg-white object-contain p-0.5 sm:h-[3.25rem] sm:w-[3.25rem]"
      />
      <span className="min-w-0">
        <span className="block font-judul text-lg font-extrabold leading-tight tracking-tight sm:text-[1.3rem]">{settings?.shortName || name}</span>
        <span className="block text-[0.72rem] leading-snug text-white/82 sm:text-[0.76rem]">Perhimpunan Dokter Paru Indonesia</span>
      </span>
    </Link>
  );
}

const dibuka = (pathname: string, to: string) => pathname === to || (to === "/mars-pdpi" && pathname === "/tentang/mars");

/** Satu butir menu layar lebar; halaman di bawahnya turun saat disentuh penunjuk atau fokus. */
function Butir({ item, keanggotaan }: { item: MenuItem; keanggotaan?: string | null }) {
  const { pathname } = useLocation();
  const aktif = bagianAktif(item, pathname);

  return (
    <li className="group relative">
      <Link
        to={item.to}
        aria-current={pathname === item.to ? "page" : undefined}
        className={`flex items-center gap-1 border-b-[2.5px] px-0.5 pb-1 pt-1.5 text-[0.92rem] font-bold transition-colors ${
          aktif ? "border-senja" : "border-transparent hover:border-white/52"
        }`}
      >
        {item.label}
        {item.children ? <ChevronDown size={14} aria-hidden /> : null}
      </Link>
      {item.children ? (
        <div className={`${item.children.length > 4 ? "w-[25rem]" : "w-56"} invisible absolute left-0 top-full z-10 pt-3 opacity-0 transition-[opacity,visibility] group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100`}>
          <ul
            className={`${item.children.length > 4 ? "grid grid-flow-col grid-cols-2 grid-rows-[repeat(4,auto)] gap-x-1" : ""} rounded-2xl border border-garis bg-white p-2 text-malam shadow-xl [&_:focus-visible]:outline-slamet`}
          >
            {item.children.map((child) => (
              <li key={child.to}>
                <Link
                  to={child.to}
                  aria-current={dibuka(pathname, child.to) ? "page" : undefined}
                  className={`block rounded-xl px-3 py-2 text-[0.95rem] hover:bg-kabut ${dibuka(pathname, child.to) ? "bg-kabut font-bold" : ""}`}
                >
                  {child.label}
                </Link>
              </li>
            ))}
            {item.to === "/tentang" && keanggotaan ? (
              <li className="col-start-1">
                <a href={keanggotaan} {...luar} className="flex items-center gap-2 rounded-xl px-3 py-2 text-[0.95rem] hover:bg-kabut">
                  Keanggotaan
                  <ArrowUpRight size={15} aria-hidden />
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      ) : null}
    </li>
  );
}

/** Menu di atas foto; menjadi bidang malam begitu halaman digulir. Di beranda selalu bidang malam. */
export function Navbar() {
  const { pathname } = useLocation();
  const settings = useSettings().data;
  const [terbuka, setTerbuka] = useState(false);
  const [digulir, setDigulir] = useState(false);
  const direktori = settings?.directoryUrl;
  const keanggotaan = settings?.membershipUrl;
  // Beranda dibuka dengan gambar slider di bawah menu, bukan di belakangnya, supaya poster tidak tertutup.
  const beranda = pathname === "/" || pathname === "/beranda";

  useEffect(() => {
    const cek = () => setDigulir(window.scrollY > 24);
    cek();
    window.addEventListener("scroll", cek, { passive: true });
    return () => window.removeEventListener("scroll", cek);
  }, []);

  useEffect(() => {
    setTerbuka(false);
    // Menu turun tertutup setelah pindah halaman.
    (document.activeElement as HTMLElement | null)?.blur();
  }, [pathname]);

  return (
    <header className={`di-gelap fixed inset-x-0 top-0 z-40 text-white transition-[background-color,box-shadow] duration-300 ${digulir ? "bg-malam shadow-lg" : beranda ? "bg-malam" : ""}`}>
      <div className={`wadah flex items-center justify-between gap-4 transition-[height] duration-300 ${digulir ? "h-[4.75rem]" : "h-[5.25rem] lg:h-[6.25rem]"}`}>
        <Merek />

        <div className="hidden shrink-0 items-center gap-6 xl:flex">
          <nav aria-label="Menu utama">
            <ul className="flex items-center gap-5">
              {menu.map((item) => (
                <Butir key={item.to} item={item} keanggotaan={keanggotaan} />
              ))}
            </ul>
          </nav>
          {/* Bergaris dan lebih kecil dari tombol senja: aksi utama pengunjung tetap Direktori Anggota. */}
          <a href={MASUK} title={KETERANGAN_MASUK} className="tombol tombol-terang !min-h-[2.75rem] !gap-1.5 !px-4 whitespace-nowrap">
            <LockKeyhole size={16} aria-hidden />
            Masuk
          </a>
          {direktori ? (
            <a href={direktori} {...luar} className="tombol tombol-senja !min-h-[2.75rem] whitespace-nowrap !px-5">
              Direktori Anggota
              <ArrowUpRight size={17} aria-hidden />
            </a>
          ) : null}
        </div>

        <div className="flex items-center gap-2.5 xl:hidden">
          <a
            href={MASUK}
            aria-label={KETERANGAN_MASUK}
            title={KETERANGAN_MASUK}
            className="hidden h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-white/52 hover:border-white sm:grid"
          >
            <LockKeyhole size={20} aria-hidden />
          </a>
          <Lembar.Root open={terbuka} onOpenChange={setTerbuka}>
            <Lembar.Trigger aria-label="Buka menu" className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-white/52 hover:border-white xl:hidden">
              <Menu size={22} aria-hidden />
            </Lembar.Trigger>
            <Lembar.Portal>
              <Lembar.Overlay className="fixed inset-0 z-50 bg-malam/58 xl:hidden" />
              <Lembar.Content
                aria-describedby={undefined}
                className="di-gelap fixed inset-y-0 right-0 z-50 w-[min(22rem,100vw)] overflow-y-auto bg-malam px-5 pb-8 pt-4 text-white xl:hidden"
              >
                <div className="flex items-center justify-between">
                  <Lembar.Title className="font-judul text-lg font-extrabold">Menu</Lembar.Title>
                  <Lembar.Close aria-label="Tutup menu" className="grid h-11 w-11 place-items-center rounded-full hover:bg-white/12">
                    <X size={22} aria-hidden />
                  </Lembar.Close>
                </div>
                <nav aria-label="Semua halaman" className="mt-3">
                  <ul>
                    {menu.map((item) => (
                      <li key={item.to} className="border-b border-white/14 py-1">
                        <Link
                          to={item.to}
                          onClick={() => setTerbuka(false)}
                          aria-current={pathname === item.to ? "page" : undefined}
                          className={`block py-2 font-judul text-xl font-extrabold ${bagianAktif(item, pathname) ? "text-senja-muda" : ""}`}
                        >
                          {item.label}
                        </Link>
                        {item.children ? (
                          <ul className="mb-2 grid grid-cols-2 gap-x-3">
                            {item.children.map((child) => (
                              <li key={child.to}>
                                <Link
                                  to={child.to}
                                  onClick={() => setTerbuka(false)}
                                  aria-current={dibuka(pathname, child.to) ? "page" : undefined}
                                  className={`block py-1.5 text-[0.95rem] ${dibuka(pathname, child.to) ? "font-bold text-senja-muda" : "text-langit"}`}
                                >
                                  {child.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </nav>
                <div className="mt-6 grid gap-3">
                  {direktori ? (
                    <a href={direktori} {...luar} className="tombol tombol-senja">
                      Direktori Anggota
                      <ArrowUpRight size={17} aria-hidden />
                    </a>
                  ) : null}
                  {keanggotaan ? (
                    <a href={keanggotaan} {...luar} className="tombol tombol-terang">
                      Keanggotaan
                    </a>
                  ) : null}
                </div>
                <div className="mt-6 border-t border-white/14 pt-5">
                  <a href={MASUK} className="tombol tombol-terang w-full">
                    <LockKeyhole size={17} aria-hidden />
                    Masuk admin
                  </a>
                  <p className="mt-2.5 text-center text-[0.8rem] text-langit">Khusus pengurus yang mengelola isi web.</p>
                </div>
              </Lembar.Content>
            </Lembar.Portal>
          </Lembar.Root>
        </div>
      </div>
    </header>
  );
}
