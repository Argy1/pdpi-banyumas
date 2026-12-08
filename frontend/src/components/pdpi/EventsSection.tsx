import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { QueryView } from "@/components/pdpi/DataState";
import { EmptyState } from "@/components/pdpi/EmptyState";
import { JudulBagian } from "@/components/pdpi/JudulBagian";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { useHome } from "@/hooks/use-api";
import type { EventItem } from "@/lib/api";
import { calendarParts, eventPlace, formatSchedule, shortDate } from "@/lib/format";

const bulanTahun = new Intl.DateTimeFormat("id-ID", { month: "short", year: "numeric", timeZone: "Asia/Jakarta" });

/** Kartu yang menumpang di tepi bawah foto, supaya acara terdekat terlihat tanpa mencari. */
function AcaraTerdekat({ acara }: { acara: EventItem }) {
  const { day } = calendarParts(acara.startsAt);
  const jam = formatSchedule(acara.startsAt, acara.endsAt).replace(/^[^,]+, /, "");
  const rincian = [
    "Acara terdekat",
    jam,
    eventPlace(acara),
    acara.formatLabel,
    acara.skp ? `${acara.skp.toLocaleString("id-ID")} SKP` : null,
    acara.quota ? `Kuota ${acara.quota.toLocaleString("id-ID")} peserta` : null,
  ].filter(Boolean);

  return (
    <article className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-4 rounded-3xl border border-garis bg-white p-4 shadow-[0_22px_50px_-24px_rgb(9_17_34/0.5)] sm:p-6 lg:grid-cols-[auto_1fr_auto] lg:gap-x-7">
      <p className="grid h-20 w-20 place-content-center rounded-2xl bg-malam text-center text-white sm:h-24 sm:w-24">
        <span className="font-judul text-3xl font-extrabold leading-none tabular-nums sm:text-[2.4rem]">{Number(day)}</span>
        <span className="mt-1 text-[0.82rem] font-bold">{bulanTahun.format(new Date(acara.startsAt))}</span>
      </p>
      <div className="min-w-0">
        <h2 className="text-xl sm:text-2xl">{acara.title}</h2>
        <p className="mt-1.5 text-[0.95rem] text-redup">{rincian.join(" · ")}</p>
      </div>
      <div className="col-span-2 flex flex-col gap-2.5 sm:flex-row lg:col-span-1">
        {acara.registrationUrl ? (
          <SmartLink href={acara.registrationUrl} className="tombol tombol-malam">
            Daftar Sekarang
            <ArrowRight size={18} aria-hidden />
          </SmartLink>
        ) : null}
        <Link to={`/event/${acara.slug}`} className={`tombol ${acara.registrationUrl ? "tombol-garis" : "tombol-malam"}`}>
          Lihat rincian
        </Link>
      </div>
    </article>
  );
}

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

/** Acara terdekat lalu daftar acara berikutnya. */
export function EventsSection() {
  const query = useHome();

  return (
    <QueryView query={query}>
      {({ events }) => {
        if (!events.length) {
          return (
            <div className="wadah pt-12 lg:pt-16">
              <EmptyState title="Belum ada agenda mendatang" description="Acara baru akan tampil di sini setelah diumumkan oleh pengurus." />
            </div>
          );
        }

        const [terdekat, ...lainnya] = events;

        return (
          <section id="event" aria-label="Agenda mendatang">
            <div className="wadah relative z-10 -mt-14">
              <AcaraTerdekat acara={terdekat} />
            </div>
            <div className="wadah py-12 lg:py-20">
              {lainnya.length ? (
                <>
                  <JudulBagian judul="Agenda berikutnya" ke="/event" label="Semua agenda" />
                  <ul className="mt-7 border-t border-garis">
                    {lainnya.map((acara) => (
                      <BarisAgenda key={acara.slug} acara={acara} />
                    ))}
                  </ul>
                </>
              ) : (
                <Link to="/event" className="tautan">
                  Semua agenda
                  <ArrowRight size={18} aria-hidden />
                </Link>
              )}
            </div>
          </section>
        );
      }}
    </QueryView>
  );
}
