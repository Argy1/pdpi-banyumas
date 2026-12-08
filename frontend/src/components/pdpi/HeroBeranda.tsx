import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { FotoLatar } from "@/components/pdpi/FotoLatar";
import { useSettings, useSiteName } from "@/hooks/use-api";

const KALIMAT = "Perhimpunan Dokter Paru Indonesia. Agenda ilmiah, dokumen, susunan pengurus, dan direktori anggota cabang.";

/** Layar pertama beranda: foto daerah, nama cabang, dan dua jalan utama. */
export function HeroBeranda() {
  const name = useSiteName();
  const settings = useSettings().data;
  const direktori = settings?.directoryUrl;

  return (
    <header className="di-gelap relative isolate flex min-h-[41rem] flex-col overflow-hidden bg-malam text-white md:min-h-[44rem] lg:min-h-[47.5rem]">
      <FotoLatar className="object-center" />
      <div className="tirai absolute inset-0 -z-10" />
      <div className="wadah flex flex-1 flex-col justify-end pb-24 pt-28 md:justify-center md:pb-20">
        <h1 className="max-w-[9.5em] text-[2.75rem] leading-[1.04] [text-shadow:0_2px_24px_rgb(9_17_34/0.4)] sm:text-6xl lg:text-[4.75rem]">
          {settings?.hero?.title || name}
        </h1>
        <p className="mt-4 max-w-[34em] text-[1.05rem] text-white/94 lg:mt-5 lg:text-xl">{settings?.hero?.subtitle || KALIMAT}</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-9">
          <Link to="/event" className="tombol tombol-senja sm:!px-8">
            Lihat Agenda
            <ArrowRight size={18} aria-hidden />
          </Link>
          {direktori ? (
            <a href={direktori} target="_blank" rel="noopener noreferrer" className="tombol tombol-terang sm:!px-8">
              Cari Dokter Paru
              <ArrowUpRight size={18} aria-hidden />
            </a>
          ) : null}
        </div>
      </div>
    </header>
  );
}
