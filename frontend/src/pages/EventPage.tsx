import { Link } from "react-router-dom";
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
import type { EventItem } from "@/lib/api";
import { calendarParts, eventPlace, formatSchedule } from "@/lib/format";
import { eventCategories, eventFormats } from "@/lib/options";

const defaults = {
  q: "",
  city: "all",
  format: "all",
  category: "all",
  sort: "newest",
  page: "1",
};

function Baris({ event }: { event: EventItem }) {
  const { day, month } = calendarParts(event.startsAt);
  const tahun = event.startsAt.slice(0, 4);

  return (
    <li className="grid gap-4 border-b-2 border-garis py-6 sm:grid-cols-[7.5rem_1fr] sm:gap-6">
      <p className={`flex items-baseline gap-2 self-start rounded-2xl px-4 py-3 text-white sm:flex-col sm:items-center sm:gap-0 sm:py-4 ${event.hasEnded ? "bg-redup" : "bg-wedelan"}`}>
        <span className="font-judul text-4xl font-extrabold leading-none tabular-nums">{Number(day)}</span>
        <span className="font-bold">{month}</span>
        <span className="text-sm text-white/78">{tahun}</span>
      </p>
      <div className="min-w-0">
        <h2 className="text-2xl">{event.title}</h2>
        <p className="mt-1.5 text-redup">
          {[formatSchedule(event.startsAt, event.endsAt).replace(/^[^,]+, /, ""), eventPlace(event), event.formatLabel, event.categoryLabel].join(" · ")}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <RegistrationBadge event={event} />
          {event.quota ? <span className="cap bg-abu text-redup">Kuota {event.quota.toLocaleString("id-ID")}</span> : null}
          {event.skp ? <span className="cap bg-wedelan-pucat text-wedelan">{event.skp.toLocaleString("id-ID")} SKP</span> : null}
        </div>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {event.registrationUrl ? (
            <SmartLink href={event.registrationUrl} className="tombol tombol-kunyit">
              Daftar Event
            </SmartLink>
          ) : null}
          <Link to={`/event/${event.slug}`} aria-label={`Detail agenda ${event.title}`} className="tombol tombol-garis">
            Detail agenda
          </Link>
        </div>
        {event.posterUrl ? <img src={event.posterUrl} alt="" loading="lazy" className="mt-4 max-h-56 rounded-2xl object-cover" /> : null}
      </div>
    </li>
  );
}

export default function EventPage() {
  const name = useSiteName();
  const { values, setValue, setFilter, reset } = useUrlQueryState(defaults);
  const [search, setSearch] = useDebouncedInput(values.q, (v) => setFilter("q", v));
  const query = useEvents(values);
  const cities = query.data?.facets.cities ?? [];
  const filtering = (["q", "city", "format", "category"] as const).some((key) => values[key] !== defaults[key]);

  return (
    <PageShell title="Agenda" description={`Agenda kegiatan ${name}.`}>
      <PageHero
        config={{
          title: "Agenda kegiatan",
          description: `Kegiatan ilmiah dan organisasi ${name}, beserta pendaftarannya.`,
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Agenda" }],
          stats: query.data?.stats,
          secondaryCta: { label: "Hubungi panitia", href: "/kontak?topic=event" },
        }}
      />

      <SectionShell className="[&>div]:!pt-0">
        <div id="list-event" className="space-y-4">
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
                  <ul className="border-t-2 border-garis">
                    {data.map((event) => (
                      <Baris key={event.slug} event={event} />
                    ))}
                  </ul>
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
