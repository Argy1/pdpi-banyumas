import { Link } from "react-router-dom";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { FilterBar } from "@/components/pdpi/FilterBar";
import { ResultMeta } from "@/components/pdpi/ResultMeta";
import { EmptyState } from "@/components/pdpi/EmptyState";
import { QueryView } from "@/components/pdpi/DataState";
import { Pagination } from "@/components/pdpi/Pagination";
import { Sampul } from "@/components/pdpi/Motif";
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
          title: "Kabar cabang",
          description: `Berita kegiatan, ringkasan ilmiah, dan informasi organisasi ${name}.`,
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Berita" }],
          stats: query.data?.stats,
          secondaryCta: { label: "Lihat galeri", href: "/galeri" },
        }}
      />

      {featured && !filtering ? (
        <article className="di-gelap bg-wulung text-white">
          <div className="wadah grid gap-6 py-8 md:grid-cols-[1.1fr_1fr] md:items-center md:gap-10 lg:py-10">
            <Sampul src={featured.coverUrl} className="aspect-[3/2] w-full rounded-2xl" />
            <div>
              <h2 className="text-[1.9rem] lg:text-[2.35rem]">
                <Link to={`/berita/${featured.slug}`} className="hover:text-kunyit hover:underline">
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-3 text-white/78">{featured.excerpt}</p>
              <p className="mt-3 text-sm text-white/72">Berita utama · {[featured.categoryLabel, formatDate(featured.publishedAt)].join(" · ")}</p>
            </div>
          </div>
        </article>
      ) : null}

      <SectionShell>
        <div id="list-berita" className="space-y-4">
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
                  <ul className="border-t-2 border-garis">
                    {data.map((article, index) => (
                      <li key={article.slug} className="grid gap-4 border-b-2 border-garis py-6 sm:grid-cols-[13rem_1fr] sm:gap-6">
                        <Sampul src={article.coverUrl} urutan={index} className="aspect-[3/2] w-full rounded-2xl" />
                        <div className="min-w-0">
                          <h2 className="text-2xl">
                            <Link to={`/berita/${article.slug}`} aria-label={`Baca artikel ${article.title}`} className="hover:text-wedelan hover:underline">
                              {article.title}
                            </Link>
                          </h2>
                          <p className="mt-2 max-w-[62ch] text-redup">{article.excerpt}</p>
                          <p className="mt-2 text-sm text-redup">{[article.categoryLabel, formatDate(article.publishedAt)].join(" · ")}</p>
                        </div>
                      </li>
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
