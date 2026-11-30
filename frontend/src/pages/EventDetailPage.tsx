import { ArrowLeft, ArrowRight, Calendar, MapPin, MonitorSmartphone, Users, Award } from "lucide-react";
import { useParams } from "react-router-dom";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { ErrorState, LoadingState } from "@/components/pdpi/DataState";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { RegistrationBadge } from "@/components/pdpi/RegistrationBadge";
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
        <div className="mx-auto max-w-3xl px-5 py-24">
          {query.isError ? <ErrorState onRetry={() => query.refetch()} /> : <LoadingState label="Memuat agenda…" />}
        </div>
      </PageShell>
    );
  }

  const description = paragraphs(event.description);
  const facts = [
    { icon: Calendar, label: "Waktu", value: formatSchedule(event.startsAt, event.endsAt) },
    { icon: MapPin, label: "Tempat", value: eventPlace(event) },
    { icon: MonitorSmartphone, label: "Format", value: event.formatLabel },
    { icon: Users, label: "Kuota", value: event.quota ? `${event.quota.toLocaleString("id-ID")} peserta` : null },
    { icon: Award, label: "SKP", value: event.skp ? event.skp.toLocaleString("id-ID") : null },
  ];

  return (
    <PageShell title={event.title} description={description[0]}>
      <PageHero
        config={{
          label: event.categoryLabel,
          title: event.title,
          description: formatSchedule(event.startsAt, event.endsAt),
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Event", href: "/event" }, { label: event.categoryLabel }],
        }}
      />

      <div className="bg-white px-5 py-12 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[7fr_5fr]">
          <div>
            {event.posterUrl ? <img src={event.posterUrl} alt={`Poster ${event.title}`} className="mb-8 w-full rounded-3xl shadow-soft" /> : null}
            <h2 className="font-display text-2xl font-bold text-navy">Tentang Kegiatan</h2>
            <div className="mt-4 space-y-4">
              {(description.length ? description : ["Keterangan lebih lanjut akan disampaikan oleh panitia."]).map((text, index) => (
                <p key={index} className="text-[15px] leading-relaxed text-slate-brand">
                  {text}
                </p>
              ))}
            </div>
            <SmartLink href="/event" className="mt-10 inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-navy hover:border-teal/35 hover:text-teal">
              <ArrowLeft size={15} aria-hidden />
              Kembali ke Event
            </SmartLink>
          </div>

          <aside className="h-fit rounded-3xl border border-slate-200 bg-ivory p-6 shadow-soft">
            <RegistrationBadge event={event} />
            <dl className="mt-5 space-y-4">
              {facts.map(({ icon: Icon, label, value }) =>
                value ? (
                  <div key={label} className="flex items-start gap-3">
                    <Icon size={17} className="mt-0.5 shrink-0 text-teal" aria-hidden />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-slate-brand">{label}</dt>
                      <dd className="text-sm font-semibold text-navy">{value}</dd>
                    </div>
                  </div>
                ) : null,
              )}
            </dl>
            {event.registrationUrl ? (
              <SmartLink href={event.registrationUrl} className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white">
                Daftar Sekarang
                <ArrowRight size={15} aria-hidden />
              </SmartLink>
            ) : (
              <SmartLink href="/kontak?topic=event" className="mt-6 flex justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-navy">
                Tanya Panitia
              </SmartLink>
            )}
          </aside>
        </div>
      </div>
    </PageShell>
  );
}
