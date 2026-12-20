import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { alur, posisiAlur } from "@/lib/alur";

/**
 * Penutup tiap halaman: jalan ke halaman sesudahnya (besar) dan sebelumnya (kecil).
 * Langit senja dengan siluet Gunung Slamet yang kakinya menyatu dengan footer.
 */
export function LanjutBaca() {
  const { pathname } = useLocation();
  const posisi = posisiAlur(pathname);

  if (posisi < 0) return null;

  const sesudah = alur[(posisi + 1) % alur.length];
  const sebelum = posisi > 0 ? alur[posisi - 1] : null;
  const kembaliKeAwal = posisi === alur.length - 1;

  return (
    <nav aria-label="Lanjut membaca" className="di-gelap langit-lanjut relative isolate overflow-hidden text-white">
      <svg viewBox="0 0 1440 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-28 w-full md:h-40">
        <path d="M0 122 C200 112 420 104 600 68 C660 54 700 22 736 16 L756 29 L776 22 L806 33 C900 88 1150 100 1440 108 V160 H0Z" className="fill-slamet" />
        <path d="M0 142 C180 122 330 150 520 136 C720 118 900 154 1100 134 C1250 120 1360 142 1440 136 V160 H0Z" className="fill-malam" />
      </svg>

      <div className="wadah flex flex-col-reverse gap-7 pb-28 pt-11 sm:flex-row sm:items-end sm:justify-between sm:gap-8 md:pb-40 lg:pt-16">
        {sebelum ? (
          <Link
            to={sebelum.to}
            aria-label={`Sebelumnya: ${sebelum.judul}`}
            className="inline-flex min-h-[2.75rem] shrink-0 items-center gap-2 self-start rounded-full border-2 border-white/52 px-5 text-[0.95rem] font-bold transition-colors hover:border-white hover:bg-white/12 sm:self-auto"
          >
            <ArrowLeft size={17} aria-hidden />
            {sebelum.judul}
          </Link>
        ) : (
          <span />
        )}

        <Link
          to={sesudah.to}
          aria-label={kembaliKeAwal ? `Kembali ke ${sesudah.judul}` : `Selanjutnya: ${sesudah.judul}`}
          className="group flex items-center justify-between gap-5 rounded-2xl sm:justify-end sm:text-right"
        >
          <span className="min-w-0">
            <span className="block font-judul text-[2rem] font-extrabold leading-tight tracking-tight group-hover:text-senja-muda sm:text-[2.6rem]">{sesudah.judul}</span>
            <span className="mt-1 block text-langit">
              {kembaliKeAwal ? "Kembali ke awal" : "Selanjutnya"} · {sesudah.isi}
            </span>
          </span>
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-senja text-malam transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
            <ArrowRight size={24} aria-hidden />
          </span>
        </Link>
      </div>
    </nav>
  );
}
