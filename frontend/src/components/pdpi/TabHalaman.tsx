import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { alur, posisiAlur } from "@/lib/alur";

/** Deretan halaman sebidang di bawah kepala halaman; menempel di bawah menu saat digulir. */
export function TabHalaman() {
  const { pathname } = useLocation();
  const kini = alur[posisiAlur(pathname)];
  const daftar = useRef<HTMLUListElement>(null);

  // Di ponsel deretannya digeser supaya halaman yang dibuka ada di tengah.
  useEffect(() => {
    const kotak = daftar.current;
    const aktif = kotak?.querySelector<HTMLElement>("[aria-current]");
    if (kotak && aktif) kotak.scrollLeft = aktif.offsetLeft - (kotak.clientWidth - aktif.offsetWidth) / 2;
  }, [kini?.to]);

  if (!kini?.grup) return null;

  return (
    <nav aria-label={`Halaman ${kini.grup}`} className="sticky top-[4.75rem] z-30 border-b border-garis bg-white">
      <ul ref={daftar} className="wadah relative flex gap-7 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {alur
          .filter((halaman) => halaman.grup === kini.grup)
          .map((halaman) => {
            const aktif = halaman.to === kini.to;
            return (
              <li key={halaman.to} className="shrink-0">
                <Link
                  to={halaman.to}
                  aria-current={aktif ? "page" : undefined}
                  className={`block whitespace-nowrap border-b-[3px] pb-3 pt-4 text-[0.95rem] font-bold transition-colors focus-visible:-outline-offset-2 ${
                    aktif ? "border-senja" : "border-transparent text-redup hover:border-garis hover:text-malam"
                  }`}
                >
                  {halaman.judul}
                </Link>
              </li>
            );
          })}
      </ul>
    </nav>
  );
}
