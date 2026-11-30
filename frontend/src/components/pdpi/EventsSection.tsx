import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { QueryView } from "@/components/pdpi/DataState";
import { EmptyState } from "@/components/pdpi/EmptyState";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { useHome } from "@/hooks/use-api";
import type { EventItem } from "@/lib/api";
import { calendarParts, eventPlace, formatSchedule, shortDate } from "@/lib/format";

const bulanTahun = new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric", timeZone: "Asia/Jakarta" });

function AcaraTerdekat({ acara }: { acara: EventItem }) {
  const { day } = calendarParts(acara.startsAt);
  const jam = formatSchedule(acara.startsAt, acara.endsAt).replace(/^[^,]+, /, "");

  return (
    <article className="di-gelap grid overflow-hidden rounded-3xl bg-wulung text-white sm:grid-cols-[13rem_1fr]">
      <p className="flex items-center gap-4 bg-wedelan px-6 py-4 sm:flex-col sm:justify-center sm:gap-2 sm:py-8">
        <span className="font-judul text-6xl font-extrabold leading-none tabular-nums sm:text-[6.5rem]">{Number(day)}</span>
        <span className="text-lg font-bold">{bulanTahun.format(new Date(acara.startsAt))}</span>
      </p>
      <div className="p-6 sm:px-9 sm:py-8">
        <h2 className="max-w-[18em] text-[1.7rem] sm:text-[2.1rem]">{acara.title}</h2>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-white/78">
          <li>{jam}</li>
          <li>{eventPlace(acara)}</li>
          <li>{acara.formatLabel}</li>
          {acara.skp ? <li>{acara.skp.toLocaleString("id-ID")} SKP</li> : null}
          {acara.quota ? <li>Kuota {acara.quota.toLocaleString("id-ID")} peserta</li> : null}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          {acara.registrationUrl ? (
            <SmartLink href={acara.registrationUrl} className="tombol tombol-kunyit w-full sm:w-auto">
              Daftar Sekarang
              <ArrowRight size={18} aria-hidden />
            </SmartLink>
          ) : null}
          <Link
            to={`/event/${acara.slug}`}
            className={`tombol w-full sm:w-auto ${acara.registrationUrl ? "tombol-terang" : "tombol-kunyit"}`}
          >
            Lihat rincian
          </Link>
        </div>
      </div>
    </article>
  );
}

/** Baris agenda yang rapat, seperti daftar acara pada papan sekretariat. */
export function BarisAgenda({ acara }: { acara: EventItem }) {
  const status = acara.hasEnded ? "Selesai" : acara.registrationLabel;
  const buka = !acara.hasEnded && acara.registrationStatus !== "closed";

  return (
    <li>
      <Link
        to={`/event/${acara.slug}`}
        className="group grid grid-cols-[5.2rem_1fr] items-center gap-x-4 gap-y-1 border-b-2 border-garis py-4 sm:grid-cols-[7rem_1fr_11rem_7rem]"
      >
        <span className="row-span-3 self-start font-judul text-xl font-extrabold tabular-nums text-soga sm:row-span-1 sm:self-center sm:text-2xl">
          {shortDate(acara.startsAt)}
        </span>
        <span className="text-[1.05rem] font-bold leading-snug group-hover:text-wedelan group-hover:underline">{acara.title}</span>
        <span className="text-redup">{acara.city ?? eventPlace(acara)}</span>
        <span className={`cap justify-self-start sm:justify-self-end ${buka ? "bg-kunyit-muda text-kunyit-tua" : "bg-abu text-redup"}`}>{status}</span>
      </Link>
    </li>
  );
}

/** Isi utama beranda: acara terdekat lalu daftar acara berikutnya. */
export function EventsSection() {
  const query = useHome();

  return (
    <div className="wadah pb-10">
      <QueryView query={query}>
        {({ events }) => {
          if (!events.length) {
            return (
              <EmptyState title="Belum ada agenda mendatang" description="Acara baru akan tampil di sini setelah diumumkan oleh pengurus." />
            );
          }
          const [terdekat, ...lainnya] = events;
          return (
            <section id="event" aria-label="Agenda mendatang">
              <AcaraTerdekat acara={terdekat} />
              {lainnya.length ? (
                <ul className="mt-3">
                  {lainnya.map((acara) => (
                    <BarisAgenda key={acara.slug} acara={acara} />
                  ))}
                </ul>
              ) : null}
            </section>
          );
        }}
      </QueryView>
      <Link to="/event" className="tautan mt-5 inline-block">
        Semua agenda
      </Link>
    </div>
  );
}
