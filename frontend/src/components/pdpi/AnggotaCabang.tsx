import { ArrowUpRight } from "lucide-react";
import { useSettings, useSiteName } from "@/hooks/use-api";

/** Penutup halaman Pengurus: daftar seluruh anggota ada di Direktori PDPI. */
export function AnggotaCabang() {
  const name = useSiteName();
  const direktori = useSettings().data?.directoryUrl;

  if (!direktori) return null;

  return (
    <div className="wadah py-10 lg:py-14">
      <div className="flex flex-col gap-5 rounded-3xl bg-kabut p-7 md:flex-row md:items-center md:justify-between sm:p-9">
        <div>
          <h2 className="text-2xl">Anggota {name}</h2>
          <p className="mt-2 text-redup">Daftar seluruh anggota cabang ada di Direktori PDPI.</p>
        </div>
        <a href={direktori} target="_blank" rel="noopener noreferrer" className="tombol tombol-malam shrink-0 self-start md:self-center">
          Buka direktori anggota
          <ArrowUpRight size={18} aria-hidden />
        </a>
      </div>
    </div>
  );
}
