import { Link } from "react-router-dom";
import { BarisAgenda } from "@/components/pdpi/EventsSection";
import { JudulBagian } from "@/components/pdpi/JudulBagian";
import { useEvents, useNews } from "@/hooks/use-api";
import { formatDate } from "@/lib/format";

const JUMLAH = 3;

/** Penutup halaman satu berita: berita lain supaya bisa terus membaca. */
export function BeritaLainnya({ kecuali }: { kecuali: string }) {
  const daftar = useNews({}).data?.data.filter((item) => item.slug !== kecuali).slice(0, JUMLAH);

  if (!daftar?.length) return null;

  return (
    <section aria-label="Berita lainnya" className="bg-kabut">
      <div className="wadah py-12 lg:py-16">
        <JudulBagian judul="Berita lainnya" ke="/berita" label="Semua berita" />
        <ul className="mt-7 border-t border-garis">
          {daftar.map((item) => (
            <li key={item.slug}>
              <Link to={`/berita/${item.slug}`} className="group flex flex-col gap-1 border-b border-garis py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                <span className="text-[1.1rem] font-bold leading-snug group-hover:text-senja-tua group-hover:underline">{item.title}</span>
                <span className="shrink-0 text-sm text-redup">{[item.categoryLabel, formatDate(item.publishedAt)].filter(Boolean).join(" · ")}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Penutup halaman satu agenda: agenda lain dengan baris yang sama seperti di beranda. */
export function AgendaLainnya({ kecuali }: { kecuali: string }) {
  const daftar = useEvents({}).data?.data.filter((item) => item.slug !== kecuali).slice(0, JUMLAH);

  if (!daftar?.length) return null;

  return (
    <section aria-label="Agenda lainnya" className="bg-kabut">
      <div className="wadah py-12 lg:py-16">
        <JudulBagian judul="Agenda lainnya" ke="/event" label="Semua agenda" />
        <ul className="mt-7 border-t border-garis">
          {daftar.map((item) => (
            <BarisAgenda key={item.slug} acara={item} />
          ))}
        </ul>
      </div>
    </section>
  );
}
