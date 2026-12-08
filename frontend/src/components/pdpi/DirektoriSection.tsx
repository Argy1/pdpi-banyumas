import { useState, type FormEvent } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { useSettings, useSiteName } from "@/hooks/use-api";
import { alamatCari } from "@/lib/direktori";

const namaSitus = (alamat: string) => {
  try {
    return new URL(alamat).hostname.replace(/^www\./, "");
  } catch {
    return "situs direktori";
  }
};

/** Kotak cari yang membuka Direktori PDPI di tab baru; data anggota tidak disalin ke web ini. */
export function DirektoriSection() {
  const name = useSiteName();
  const direktori = useSettings().data?.directoryUrl;
  const [nama, setNama] = useState("");

  if (!direktori) return null;

  const cari = (event: FormEvent) => {
    event.preventDefault();
    window.open(alamatCari(direktori, nama), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="direktori-anggota" className="di-gelap bg-malam text-white">
      <div className="wadah grid gap-8 py-14 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16 lg:py-20">
        <div>
          <h2 className="max-w-[12em] text-[2rem] lg:text-[2.6rem]">Cari dokter paru anggota cabang</h2>
          <p className="mt-3 max-w-[34em] text-langit">Daftar anggota {name} ada di Direktori PDPI.</p>
        </div>
        <form onSubmit={cari}>
          <div className="flex flex-col gap-2 rounded-3xl bg-white p-2 sm:flex-row sm:rounded-full">
            <label className="flex min-h-[3rem] min-w-0 flex-1 items-center gap-3 rounded-full px-4 text-redup focus-within:outline focus-within:outline-2 focus-within:outline-slamet">
              <Search size={20} className="shrink-0" aria-hidden />
              <input
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                aria-label="Nama dokter"
                placeholder="Ketik nama dokter"
                className="w-full min-w-0 bg-transparent text-malam placeholder:text-redup focus:outline-none focus-visible:outline-none"
              />
            </label>
            <button type="submit" className="tombol tombol-senja">
              Cari
              <ArrowUpRight size={18} aria-hidden />
            </button>
          </div>
          <div className="mt-4 flex flex-wrap justify-between gap-x-6 gap-y-1 px-2 text-[0.9rem] text-langit">
            <a href={direktori} target="_blank" rel="noopener noreferrer" className="font-bold text-white underline underline-offset-[5px]">
              Lihat semua anggota cabang
            </a>
            <p>Membuka {namaSitus(direktori)} di tab baru.</p>
          </div>
        </form>
      </div>
    </section>
  );
}
