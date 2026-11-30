import { CalendarDays, MapPin, MonitorSmartphone, Users } from "lucide-react";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { FilterBar } from "@/components/pdpi/FilterBar";
import { ResultMeta } from "@/components/pdpi/ResultMeta";
import { EmptyState } from "@/components/pdpi/EmptyState";
import { QueryView } from "@/components/pdpi/DataState";
import { Pagination } from "@/components/pdpi/Pagination";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { RegistrationBadge } from "@/components/pdpi/RegistrationBadge";
import { useEvents, useSiteName } from "@/hooks/use-api";
import { useDebouncedInput } from "@/hooks/use-debounced-input";
import { useUrlQueryState } from "@/hooks/use-url-query-state";
import { eventPlace, formatDate } from "@/lib/format";
import { eventCategories, eventFormats } from "@/lib/options";

const defaults = {
  q: "",
  city: "all",
  format: "all",
  category: "all",
  sort: "newest",
  page: "1",
};

export default function EventPage() {
  const name = useSiteName();
  const { values, setValue, setFilter, reset } = useUrlQueryState(defaults);
  const [search, setSearch] = useDebouncedInput(values.q, (v) => setFilter("q", v));
  const query = useEvents(values);
  const cities = query.data?.facets.cities ?? [];
  const filtering = (["q", "city", "format", "category"] as const).some((key) => values[key] !== defaults[key]);

  return (
    <PageShell title="Event" description={`Agenda kegiatan ${name}.`}>
      <PageHero
        config={{
          label: "Event",
          title: "Agenda Kegiatan Ilmiah dan Organisasi",
          description: `Kalender kegiatan ${name} untuk memperkuat pembelajaran klinis, kolaborasi, dan dampak pelayanan respirasi.`,
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Event" }],
          stats: query.data?.stats,
          cta: { label: "Lihat Daftar Event", href: "#list-event" },
          secondaryCta: { label: "Hubungi Panitia", href: "/kontak?topic=event" },
        }}
      />

      <SectionShell tone="ivory" className="relative">
        <div id="list-event" className="scroll-mt-28 space-y-4">
          <FilterBar
            query={search}
            onQueryChange={setSearch}
            queryPlaceholder="Cari judul event, kota, atau tempat..."
            filters={[
              {
                key: "city",
                label: "Kota",
                value: values.city,
                onChange: (v) => setFilter("city", v),
                options: [
                  { label: "Semua", value: "all" },
                  // Kota dari alamat tetap muncul walau belum ada di daftar yang dimuat.
                  ...Array.from(new Set([...cities, ...(values.city !== "all" ? [values.city] : [])])).map((city) => ({ label: city, value: city })),
                ],
              },
              { key: "format", label: "Format", value: values.format, onChange: (v) => setFilter("format", v), options: eventFormats },
              { key: "category", label: "Kategori", value: values.category, onChange: (v) => setFilter("category", v), options: eventCategories },
            ]}
            sortOptions={[
              { label: "Terbaru", value: "newest" },
              { label: "Terlama", value: "oldest" },
            ]}
            sortValue={values.sort}
            onSortChange={(v) => setFilter("sort", v)}
            onReset={reset}
          />

          <QueryView query={query}>
            {({ data, meta }) => (
              <>
                <ResultMeta total={meta.total} shown={data.length} label="event" />

                {data.length === 0 ? (
                  filtering ? (
                    <EmptyState title="Event tidak ditemukan" description="Coba ubah kata kunci atau filter agar hasil lebih sesuai." actionLabel="Reset Filter" onAction={reset} />
                  ) : (
                    <EmptyState title="Belum ada event" description="Agenda akan tampil setelah diumumkan oleh pengurus." />
                  )
                ) : (
                  <div className="grid gap-4 md:grid-cols-2">
                    {data.map((event) => (
                      <article key={event.slug} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft transition-all hover:-translate-y-1 hover:shadow-card">
                        {event.posterUrl ? <img src={event.posterUrl} alt="" loading="lazy" className="h-48 w-full object-cover" /> : null}
                        <div className="flex flex-1 flex-col p-5">
                          <p className="inline-flex w-fit items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-slate-dark">
                            <CalendarDays size={12} aria-hidden />
                            {formatDate(event.startsAt)}
                          </p>
                          <h3 className="mt-3 font-display text-2xl font-bold text-navy">{event.title}</h3>
                          <p className="mt-2 text-sm text-slate-brand">
                            {event.categoryLabel} • {event.formatLabel}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-dark">
                              <MapPin size={12} aria-hidden />
                              {eventPlace(event)}
                            </span>
                            {event.quota ? (
                              <span className="inline-flex items-center gap-1 rounded-full border border-teal/35 bg-teal/12 px-3 py-1 text-xs text-teal">
                                <Users size={12} aria-hidden />
                                Kuota {event.quota.toLocaleString("id-ID")}
                              </span>
                            ) : null}
                            {event.skp ? (
                              <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-dark">
                                <MonitorSmartphone size={12} aria-hidden />
                                {event.skp.toLocaleString("id-ID")} SKP
                              </span>
                            ) : null}
                            <RegistrationBadge event={event} />
                          </div>
                          <div className="mt-auto flex flex-wrap gap-2 pt-4">
                            {event.registrationUrl ? (
                              <SmartLink href={event.registrationUrl} className="rounded-xl bg-navy px-4 py-2 text-xs font-semibold text-white">
                                Daftar Event
                              </SmartLink>
                            ) : null}
                            <SmartLink href={`/event/${event.slug}`} aria-label={`Detail agenda ${event.title}`} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-dark">
                              Detail Agenda
                            </SmartLink>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}

                <Pagination page={meta.page} lastPage={meta.lastPage} onChange={(page) => setValue("page", String(page))} />
              </>
            )}
          </QueryView>
        </div>
      </SectionShell>
    </PageShell>
  );
}
