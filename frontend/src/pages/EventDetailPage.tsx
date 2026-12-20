import { ArrowLeft, ArrowRight } from "lucide-react";
import { useParams } from "react-router-dom";
import { PageShell, RuangMenu } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { ErrorState, LoadingState } from "@/components/pdpi/DataState";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { RegistrationBadge } from "@/components/pdpi/RegistrationBadge";
import { AgendaLainnya } from "@/components/pdpi/Lainnya";
import { useEvent } from "@/hooks/use-api";
import { ApiError } from "@/lib/api";
import { eventPlace, formatSchedule, paragraphs } from "@/lib/format";
import NotFound from "./NotFound";

export default function EventDetailPage() {
  const { slug = "" } = useParams();
  const query = useEvent(slug);
  const event = query.data;

  if (query.error instanceof ApiError && query.error.status === 404) return <NotFound />;

  if (!event) {
    return (
      <PageShell title="Event">
        <RuangMenu />
        <div className="wadah py-16">
          {query.isError ? <ErrorState onRetry={() => query.refetch()} /> : <LoadingState label="Memuat agenda…" />}
        </div>
      </PageShell>
    );
  }

  const description = paragraphs(event.description);
  const facts = [
    { label: "Waktu", value: formatSchedule(event.startsAt, event.endsAt) },
    { label: "Tempat", value: eventPlace(event) },
    { label: "Format", value: event.formatLabel },
    { label: "Kuota", value: event.quota ? `${event.quota.toLocaleString("id-ID")} peserta` : null },
    { label: "SKP", value: event.skp ? event.skp.toLocaleString("id-ID") : null },
  ];

  return (
    <PageShell title={event.title} description={description[0]}>
      <PageHero
        config={{
          title: event.title,
          description: event.categoryLabel,
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Agenda", href: "/event" }, { label: event.categoryLabel }],
        }}
      />

      <div className="wadah grid gap-8 py-10 lg:py-14 xl:grid-cols-[1.4fr_1fr]">
        <aside className="di-gelap h-fit rounded-3xl bg-malam p-6 text-white xl:order-2">
          <RegistrationBadge event={event} />
          <dl className="mt-5 space-y-4">
            {facts.map(({ label, value }) =>
              value ? (
                <div key={label}>
                  <dt className="text-sm text-white/72">{label}</dt>
                  <dd className="text-lg font-bold">{value}</dd>
                </div>
              ) : null,
            )}
          </dl>
          {event.registrationUrl ? (
            <SmartLink href={event.registrationUrl} className="tombol tombol-senja mt-6 w-full">
              Daftar Sekarang
              <ArrowRight size={18} aria-hidden />
            </SmartLink>
          ) : (
            <SmartLink href="/kontak?topic=event" className="tombol tombol-terang mt-6 w-full">
              Tanya panitia
            </SmartLink>
          )}
        </aside>

        <div>
          {event.posterUrl ? <img src={event.posterUrl} alt={`Poster ${event.title}`} className="mb-8 w-full rounded-3xl" /> : null}
          <h2 className="text-[1.75rem]">Tentang kegiatan</h2>
          <div className="mt-4 max-w-[68ch] space-y-4">
            {(description.length ? description : ["Keterangan lebih lanjut akan disampaikan oleh panitia."]).map((text, index) => (
              <p key={index}>{text}</p>
            ))}
          </div>
          <SmartLink href="/event" className="tombol tombol-garis mt-9">
            <ArrowLeft size={17} aria-hidden />
            Kembali ke agenda
          </SmartLink>
        </div>
      </div>

      <AgendaLainnya kecuali={event.slug} />
    </PageShell>
  );
}
