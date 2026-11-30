import { ArrowUpRight, Sparkles } from "lucide-react";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { FilterBar } from "@/components/pdpi/FilterBar";
import { ResultMeta } from "@/components/pdpi/ResultMeta";
import { EmptyState } from "@/components/pdpi/EmptyState";
import { newsItems } from "@/data/pdpiMockData";
import { matchesQuery, pageCount, paginate, sortByDate } from "@/lib/pdpi-data-utils";
import { useUrlQueryState } from "@/hooks/use-url-query-state";

const defaults = {
  q: "",
  category: "all",
  sort: "newest",
  page: "1",
};

export default function BeritaPage() {
  const { values, setValue, reset } = useUrlQueryState(defaults);
  const perPage = 4;

  const filtered = newsItems
    .filter((item) => matchesQuery(`${item.title} ${item.excerpt} ${item.category}`, values.q))
    .filter((item) => values.category === "all" || item.category === values.category);

  const sorted =
    values.sort === "popular"
      ? [...filtered].sort((a, b) => b.popularity - a.popularity)
      : sortByDate(filtered, values.sort === "oldest" ? "oldest" : "newest");

  const totalPages = pageCount(sorted.length, perPage);
  const currentPage = Math.min(Math.max(Number(values.page) || 1, 1), totalPages);
  const paged = paginate(sorted, currentPage, perPage);
  const featured = sorted[0];

  return (
    <PageShell>
      <PageHero
        config={{
          label: "Berita & Publikasi",
          title: "Editorial Resmi PDPI Cabang Surakarta",
          description: "Kanal publikasi organisasi untuk update kegiatan, ringkasan ilmiah, dan informasi strategis terkini.",
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Berita" }],
          stats: [
            { label: "Artikel Tahun Ini", value: 142 },
            { label: "Rubrik Aktif", value: 9 },
            { label: "Pembaca Mingguan", value: 5200, suffix: "+" },
            { label: "Kolaborator Konten", value: 34 },
          ],
          cta: { label: "Lihat Artikel Terbaru", href: "#list-berita" },
          secondaryCta: { label: "Kirim Publikasi", href: "/kontak" },
        }}
        tickerItems={["Bulletin mingguan terbit setiap Jumat", "Rubrik ilmiah ditelaah oleh tim editor", "Artikel populer diperbarui real-time"]}
      />

      <SectionShell tone="white">
        <div className="rounded-3xl border border-slate-200 bg-ivory p-6 shadow-soft">
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-teal">
            <Sparkles size={12} />
            Featured Article
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-navy">{featured?.title ?? "Belum ada artikel unggulan"}</h2>
          <p className="mt-2 text-sm text-slate-brand">{featured?.excerpt}</p>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-light">
            <span>{featured ? new Date(featured.date).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" }) : "-"}</span>
            <span>•</span>
            <span className="uppercase">{featured?.category ?? "-"}</span>
          </div>
        </div>
      </SectionShell>

      <SectionShell tone="ivory" className="relative">
        <div id="list-berita" className="space-y-4">
          <FilterBar
            query={values.q}
            onQueryChange={(v) => {
              setValue("q", v);
              setValue("page", "1");
            }}
            queryPlaceholder="Cari judul berita, rubrik, atau topik..."
            filters={[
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
                  { label: "Organisasi", value: "organisasi" },
                  { label: "Ilmiah", value: "ilmiah" },
                  { label: "Kegiatan", value: "kegiatan" },
                  { label: "Pengabdian", value: "pengabdian" },
                  { label: "Kemitraan", value: "kemitraan" },
                  { label: "Advokasi", value: "advokasi" },
                ],
              },
            ]}
            sortOptions={[
              { label: "Terbaru", value: "newest" },
              { label: "Terlama", value: "oldest" },
              { label: "Terpopuler", value: "popular" },
            ]}
            sortValue={values.sort}
            onSortChange={(v) => setValue("sort", v)}
            onReset={reset}
          />

          <ResultMeta total={sorted.length} shown={paged.length} label="artikel" />

          {paged.length === 0 ? (
            <EmptyState
              title="Artikel tidak ditemukan"
              description="Coba ubah kategori atau kata pencarian."
              actionLabel="Reset Filter"
              onAction={reset}
            />
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {paged.map((article) => (
                <article key={article.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:-translate-y-1 hover:shadow-card">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-teal">{article.category}</p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-navy">{article.title}</h3>
                  <p className="mt-2 text-sm text-slate-brand">{article.excerpt}</p>
                  <div className="mt-4 flex items-center justify-between text-sm text-slate-light">
                    <span>{new Date(article.date).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" })}</span>
                    <a href="/dokumen" className="inline-flex items-center gap-1 font-semibold text-teal">
                      Baca artikel
                      <ArrowUpRight size={13} />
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
