import { ArrowUpRight, Sparkles } from "lucide-react";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { FilterBar } from "@/components/pdpi/FilterBar";
import { ResultMeta } from "@/components/pdpi/ResultMeta";
import { EmptyState } from "@/components/pdpi/EmptyState";
import { QueryView } from "@/components/pdpi/DataState";
import { Pagination } from "@/components/pdpi/Pagination";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { useNews, useSiteName } from "@/hooks/use-api";
import { useDebouncedInput } from "@/hooks/use-debounced-input";
import { useUrlQueryState } from "@/hooks/use-url-query-state";
import { formatDate } from "@/lib/format";
import { newsCategories } from "@/lib/options";

const defaults = {
  q: "",
  category: "all",
  sort: "newest",
  page: "1",
};

export default function BeritaPage() {
  const name = useSiteName();
  const { values, setValue, setFilter, reset } = useUrlQueryState(defaults);
  const [search, setSearch] = useDebouncedInput(values.q, (v) => setFilter("q", v));
  const query = useNews(values);
  const featured = query.data?.featured;
  const filtering = values.q !== "" || values.category !== "all";

  return (
    <PageShell title="Berita" description={`Kabar terbaru ${name}.`}>
      <PageHero
        config={{
          label: "Berita & Publikasi",
          title: `Berita ${name}`,
          description: "Kanal publikasi organisasi untuk kabar kegiatan, ringkasan ilmiah, dan informasi terkini.",
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Berita" }],
          stats: query.data?.stats,
          cta: { label: "Lihat Artikel Terbaru", href: "#list-berita" },
          secondaryCta: { label: "Kirim Publikasi", href: "/kontak" },
        }}
      />

      {featured ? (
        <SectionShell tone="white">
          <article className="overflow-hidden rounded-3xl border border-slate-200 bg-ivory shadow-soft md:flex">
            {featured.coverUrl ? <img src={featured.coverUrl} alt="" className="h-56 w-full object-cover md:h-auto md:w-2/5" /> : null}
            <div className="flex-1 p-6">
              <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-teal">
                <Sparkles size={12} aria-hidden />
                Artikel Utama
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-navy">
                <SmartLink href={`/berita/${featured.slug}`} className="hover:text-teal">
                  {featured.title}
                </SmartLink>
              </h2>
              <p className="mt-2 text-sm text-slate-brand">{featured.excerpt}</p>
              <div className="mt-4 flex items-center gap-3 text-sm text-slate-light">
                <span>{formatDate(featured.publishedAt)}</span>
                <span aria-hidden>•</span>
                <span>{featured.categoryLabel}</span>
              </div>
            </div>
          </article>
        </SectionShell>
      ) : null}

      <SectionShell tone="ivory" className="relative">
        <div id="list-berita" className="scroll-mt-28 space-y-4">
          <FilterBar
            query={search}
            onQueryChange={setSearch}
            queryPlaceholder="Cari judul atau isi berita..."
            filters={[
              {
                key: "category",
                label: "Kategori",
                value: values.category,
                onChange: (v) => setFilter("category", v),
                options: newsCategories,
              },
            ]}
            sortOptions={[
              { label: "Terbaru", value: "newest" },
              { label: "Terlama", value: "oldest" },
              { label: "Terpopuler", value: "popular" },
            ]}
            sortValue={values.sort}
            onSortChange={(v) => setFilter("sort", v)}
            onReset={reset}
          />

          <QueryView query={query}>
            {({ data, meta }) => (
              <>
                <ResultMeta total={meta.total} shown={data.length} label="artikel" />

                {data.length === 0 ? (
                  filtering ? (
                    <EmptyState title="Artikel tidak ditemukan" description="Coba ubah kategori atau kata pencarian." actionLabel="Reset Filter" onAction={reset} />
                  ) : (
                    <EmptyState title="Belum ada berita" description="Berita akan tampil setelah diterbitkan oleh pengurus." />
                  )
                ) : (
                  <div className="grid gap-4 md:grid-cols-2">
                    {data.map((article) => (
                      <article key={article.slug} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:-translate-y-1 hover:shadow-card">
                        {article.coverUrl ? <img src={article.coverUrl} alt="" loading="lazy" className="h-44 w-full object-cover" /> : null}
                        <div className="flex flex-1 flex-col p-5">
                          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-teal">{article.categoryLabel}</p>
                          <h3 className="mt-2 font-display text-2xl font-bold text-navy">{article.title}</h3>
                          <p className="mt-2 text-sm text-slate-brand">{article.excerpt}</p>
                          <div className="mt-auto flex items-center justify-between gap-3 pt-4 text-sm text-slate-light">
                            <span>{formatDate(article.publishedAt)}</span>
                            <SmartLink href={`/berita/${article.slug}`} aria-label={`Baca artikel ${article.title}`} className="inline-flex items-center gap-1 font-semibold text-teal">
                              Baca artikel
                              <ArrowUpRight size={13} aria-hidden />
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
