import { Link } from "react-router-dom";
import { QueryView } from "@/components/pdpi/DataState";
import { JudulBagian } from "@/components/pdpi/JudulBagian";
import { useHome } from "@/hooks/use-api";
import type { EventItem } from "@/lib/api";
import { eventPlace, shortDate } from "@/lib/format";

/** Satu baris agenda: tanggal, judul, kota, dan status. */
export function BarisAgenda({ acara }: { acara: EventItem }) {
  const status = acara.hasEnded ? "Selesai" : acara.registrationLabel;
  const buka = !acara.hasEnded && acara.registrationStatus !== "closed";

  return (
    <li>
      <Link
        to={`/event/${acara.slug}`}
        className="group grid grid-cols-[4.75rem_1fr] items-center gap-x-4 gap-y-1 border-b border-garis py-5 sm:grid-cols-[7rem_1fr_11rem_7rem]"
      >
        <span className="row-span-3 self-start font-judul text-xl font-extrabold tracking-tight tabular-nums sm:row-span-1 sm:self-center sm:text-2xl">
          {shortDate(acara.startsAt)}
        </span>
        <span className="text-[1.1rem] font-bold leading-snug group-hover:text-senja-tua group-hover:underline">{acara.title}</span>
        <span className="text-redup">{acara.city ?? eventPlace(acara)}</span>
        <span className={`cap justify-self-start sm:justify-self-end ${buka ? "bg-senja-pucat text-senja-tua" : "bg-kabut text-redup"}`}>{status}</span>
      </Link>
    </li>
  );
}

/** Daftar agenda mendatang; bagian ini hilang bila belum ada agenda. */
export function EventsSection() {
  const query = useHome();

  return (
    <QueryView query={query}>
      {({ events }) =>
        events.length ? (
          <section id="event" aria-label="Agenda mendatang">
            <div className="wadah py-12 lg:py-20">
              <JudulBagian judul="Agenda mendatang" ke="/event" label="Semua agenda" />
              <ul className="mt-7 border-t border-garis">
                {events.map((acara) => (
                  <BarisAgenda key={acara.slug} acara={acara} />
                ))}
              </ul>
            </div>
          </section>
        ) : null
      }
    </QueryView>
  );
}
