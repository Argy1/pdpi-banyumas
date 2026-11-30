import { CalendarDays, MapPin, MonitorSmartphone, Users } from "lucide-react";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { FilterBar } from "@/components/pdpi/FilterBar";
import { ResultMeta } from "@/components/pdpi/ResultMeta";
import { EmptyState } from "@/components/pdpi/EmptyState";
import { eventItems } from "@/data/pdpiMockData";
import { matchesQuery, pageCount, paginate, sortByDate } from "@/lib/pdpi-data-utils";
import { useUrlQueryState } from "@/hooks/use-url-query-state";

const defaults = {
  q: "",
  city: "all",
  format: "all",
  category: "all",
  sort: "newest",
  page: "1",
};

export default function EventPage() {
  const { values, setValue, reset } = useUrlQueryState(defaults);
  const perPage = 4;

  const filtered = eventItems
    .filter((item) => matchesQuery(`${item.title} ${item.city} ${item.category}`, values.q))
    .filter((item) => values.city === "all" || item.city.toLowerCase() === values.city)
    .filter((item) => values.format === "all" || item.format === values.format)
    .filter((item) => values.category === "all" || item.category === values.category);

  const sorted = sortByDate(filtered, values.sort === "oldest" ? "oldest" : "newest");
  const totalPages = pageCount(sorted.length, perPage);
  const currentPage = Math.min(Math.max(Number(values.page) || 1, 1), totalPages);
  const paged = paginate(sorted, currentPage, perPage);

  return (
    <PageShell>
      <PageHero
        config={{
          label: "Event",
          title: "Agenda Kegiatan Ilmiah dan Organisasi",
          description: "Kalender event cabang dirancang untuk memperkuat pembelajaran klinis, kolaborasi, dan dampak pelayanan respirasi.",
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Event" }],
          stats: [
            { label: "Agenda Tahun Ini", value: 96, suffix: "+" },
            { label: "Kota Penyelenggara", value: 15 },
            { label: "Peserta Tercatat", value: 3200, suffix: "+" },
            { label: "Mitra Kegiatan", value: 38 },
          ],
          cta: { label: "Lihat Semua Event", href: "#list-event" },
          secondaryCta: { label: "Hubungi Panitia", href: "/kontak" },
        }}
        tickerItems={["Registrasi event dibuka setiap minggu", "Format hybrid tersedia untuk beberapa kegiatan", "Prioritas anggota aktif PDPI Surakarta"]}
      />

      <SectionShell tone="ivory" className="relative">
        <div id="list-event" className="space-y-4">
          <FilterBar
            query={values.q}
            onQueryChange={(v) => {
              setValue("q", v);
              setValue("page", "1");
            }}
            queryPlaceholder="Cari judul event, kota, atau kategori..."
            filters={[
              {
                key: "city",
                label: "Kota",
                value: values.city,
                onChange: (v) => {
                  setValue("city", v);
                  setValue("page", "1");
                },
                options: [
                  { label: "Semua", value: "all" },
                  { label: "Surakarta", value: "surakarta" },
                  { label: "Karanganyar", value: "karanganyar" },
                  { label: "Klaten", value: "klaten" },
                  { label: "Online", value: "online" },
                ],
              },
              {
                key: "format",
                label: "Format",
                value: values.format,
                onChange: (v) => {
                  setValue("format", v);
                  setValue("page", "1");
                },
                options: [
                  { label: "Semua", value: "all" },
                  { label: "Offline", value: "offline" },
                  { label: "Online", value: "online" },
                  { label: "Hybrid", value: "hybrid" },
                ],
              },
              {
                key: "category",
                label: "Kategori",
                value: values.category,
                onChange: (v) => {
                  setValue("category", v);
                  setValue("page", "1");
                },
                options: [
                  { label: "Semua", value: "all" },
                  { label: "Ilmiah", value: "ilmiah" },
                  { label: "Pelatihan", value: "pelatihan" },
                  { label: "Advokasi", value: "advokasi" },
                  { label: "Pengabdian", value: "pengabdian" },
                  { label: "Kemitraan", value: "kemitraan" },
                ],
              },
            ]}
            sortOptions={[
              { label: "Terbaru", value: "newest" },
              { label: "Terlama", value: "oldest" },
            ]}
            sortValue={values.sort}
            onSortChange={(v) => setValue("sort", v)}
            onReset={reset}
          />

          <ResultMeta total={sorted.length} shown={paged.length} label="event" />

          {paged.length === 0 ? (
            <EmptyState
              title="Event tidak ditemukan"
              description="Coba ubah kata kunci atau filter agar hasil lebih sesuai."
              actionLabel="Reset Filter"
              onAction={reset}
            />
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {paged.map((event) => (
                <article key={event.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card">
                  <p className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-slate-dark">
                    <CalendarDays size={12} />
                    {new Date(event.date).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" })}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-bold text-navy">{event.title}</h3>
                  <p className="mt-2 text-sm text-slate-brand">
                    Kategori {event.category} • Format {event.format}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-dark">
                      <MapPin size={12} />
                      {event.city}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-teal/30 bg-teal/10 px-3 py-1 text-xs text-teal">
                      <Users size={12} />
                      Seat {event.seats}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-gold/35 bg-gold/10 px-3 py-1 text-xs text-gold">
                      <MonitorSmartphone size={12} />
                      {event.status}
                    </span>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <a href="/kontak" className="rounded-xl bg-navy px-4 py-2 text-xs font-semibold text-white">
                      Daftar Event
                    </a>
                    <a href="/dokumen" className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-dark">
                      Detail Agenda
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3">
            <p className="text-sm text-slate-brand">
              Halaman {currentPage} dari {totalPages}
            </p>
            <div className="flex gap-2">
              <button
                disabled={currentPage <= 1}
                onClick={() => setValue("page", String(Math.max(1, currentPage - 1)))}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-dark disabled:opacity-40"
              >
                Sebelumnya
              </button>
              <button
                disabled={currentPage >= totalPages}
                onClick={() => setValue("page", String(Math.min(totalPages, currentPage + 1)))}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-dark disabled:opacity-40"
              >
                Berikutnya
              </button>
            </div>
          </div>
        </div>
      </SectionShell>
    </PageShell>
  );
}
