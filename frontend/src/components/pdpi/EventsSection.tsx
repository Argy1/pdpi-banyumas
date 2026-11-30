import { ArrowRight, Calendar, Clock, MapPin, Users } from "lucide-react";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { useHome } from "@/hooks/use-api";
import { calendarParts, eventPlace, formatDate, formatSchedule } from "@/lib/format";

export function EventsSection() {
  const events = useHome().data?.events;

  if (!events?.length) return null;

  const [featured, ...others] = events;
  const { day, month } = calendarParts(featured.startsAt);
  const schedule = formatSchedule(featured.startsAt, featured.endsAt);

  return (
    <section id="event" className="relative overflow-hidden bg-ivory py-24 lg:py-28">
      <div className="divider-teal absolute left-0 right-0 top-0" />
      <div className="pointer-events-none absolute right-0 top-16 h-[280px] w-[280px] rounded-full bg-teal/8 blur-[90px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="section-label">
              <span className="h-px w-5 bg-teal" />
              Agenda Mendatang
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-navy sm:text-[2.1rem]">Agenda kegiatan mendatang</h2>
          </div>
          <SmartLink href="/event" className="animated-link inline-flex items-center gap-2 text-sm font-semibold text-teal hover:text-teal-light">
            Semua Event
            <ArrowRight size={14} />
          </SmartLink>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <article className={`card-hover relative overflow-hidden rounded-3xl bg-navy shadow-elevated ${others.length ? "lg:col-span-3" : "lg:col-span-5"}`}>
            <div className="relative h-52 bg-gradient-to-br from-navy via-navy-light to-teal">
              {featured.posterUrl ? (
                <img src={featured.posterUrl} alt="" className="h-full w-full object-cover" />
              ) : (
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,hsl(168_62%_58%_/_0.30),transparent_42%),radial-gradient(circle_at_78%_70%,hsl(40_68%_56%_/_0.25),transparent_42%)]" />
              )}
              <div className="absolute left-4 top-4 rounded-full bg-teal px-3 py-1 text-xs font-bold text-white">{featured.categoryLabel}</div>
              {featured.skp ? (
                <div className="absolute right-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-bold text-navy">
                  {featured.skp.toLocaleString("id-ID")} SKP
                </div>
              ) : null}
            </div>
            <div className="grid gap-4 p-6 md:grid-cols-[88px_1fr] md:gap-5">
              <div className="panel-premium self-start rounded-2xl px-3 py-3 text-center">
                <p className="font-display text-3xl font-bold text-navy">{day}</p>
                <p className="text-xs font-bold tracking-[0.16em] text-teal">{month}</p>
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-2xl font-bold leading-snug text-white">{featured.title}</h3>
                {featured.description ? <p className="line-clamp-3 text-sm leading-relaxed text-white/66">{featured.description}</p> : null}

                <div className="grid gap-2.5 text-xs text-white/72 sm:grid-cols-2">
                  <span className="inline-flex items-center gap-2">
                    <Calendar size={13} className="shrink-0 text-teal-bright" aria-hidden />
                    {formatDate(featured.startsAt)}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Clock size={13} className="shrink-0 text-gold" aria-hidden />
                    {schedule.replace(`${formatDate(featured.startsAt)}, `, "")}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <MapPin size={13} className="shrink-0 text-terra-light" aria-hidden />
                    {eventPlace(featured)}
                  </span>
                  {featured.quota ? (
                    <span className="inline-flex items-center gap-2">
                      <Users size={13} className="shrink-0 text-teal-bright" aria-hidden />
                      Kuota {featured.quota.toLocaleString("id-ID")} peserta
                    </span>
                  ) : null}
                </div>

                <div className="flex flex-wrap gap-3">
                  {featured.registrationUrl ? (
                    <SmartLink
                      href={featured.registrationUrl}
                      className="sheen-hover inline-flex items-center gap-2 rounded-xl bg-teal px-5 py-2.5 text-sm font-semibold text-white shadow-teal transition-all hover:-translate-y-0.5 hover:bg-teal-light"
                    >
                      Daftar Sekarang
                      <ArrowRight size={14} />
                    </SmartLink>
                  ) : null}
                  <SmartLink
                    href={`/event/${featured.slug}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/24 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-white/12"
                  >
                    Detail event
                  </SmartLink>
                </div>
              </div>
            </div>
          </article>

          {others.length ? (
            <div className="flex flex-col gap-4 lg:col-span-2">
              {others.map((item) => (
                <article key={item.slug} className="card-hover-sm group rounded-2xl border border-border bg-white p-5 shadow-soft">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <span className="rounded-full bg-ivory px-2.5 py-1 text-[11px] font-semibold text-navy">{item.categoryLabel}</span>
                    <span className="text-[11px] text-slate-light">{formatDate(item.startsAt)}</span>
                  </div>
                  <h3 className="text-sm font-semibold leading-snug text-navy transition-colors group-hover:text-teal">{item.title}</h3>
                  <p className="mt-2 text-xs text-slate-brand">{eventPlace(item)}</p>
                  <SmartLink
                    href={`/event/${item.slug}`}
                    aria-label={`Detail event ${item.title}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-teal transition-colors hover:text-teal-light"
                  >
                    Detail event
                    <ArrowRight size={12} />
                  </SmartLink>
                </article>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
