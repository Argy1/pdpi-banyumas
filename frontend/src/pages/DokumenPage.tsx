import { Download } from "lucide-react";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { FilterBar } from "@/components/pdpi/FilterBar";
import { ResultMeta } from "@/components/pdpi/ResultMeta";
import { EmptyState } from "@/components/pdpi/EmptyState";
import { QueryView } from "@/components/pdpi/DataState";
import { Pagination } from "@/components/pdpi/Pagination";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { useDocuments, useSiteName } from "@/hooks/use-api";
import { useDebouncedInput } from "@/hooks/use-debounced-input";
import { useUrlQueryState } from "@/hooks/use-url-query-state";
import { formatDate, formatFileSize } from "@/lib/format";
import { documentCategories } from "@/lib/options";

const defaults = {
  q: "",
  category: "all",
  type: "all",
  year: "all",
  sort: "newest",
  page: "1",
};

/** Pilihan dari data, ditambah nilai yang sedang dipakai supaya kotaknya tidak kosong. */
function facetOptions(values: string[], current: string, label: (value: string) => string = (value) => value) {
  const merged = Array.from(new Set([...values, ...(current !== "all" ? [current] : [])]));
  return [{ label: "Semua", value: "all" }, ...merged.map((value) => ({ label: label(value), value }))];
}

export default function DokumenPage() {
  const name = useSiteName();
  const { values, setValue, setFilter, reset } = useUrlQueryState(defaults);
  const [search, setSearch] = useDebouncedInput(values.q, (v) => setFilter("q", v));
  const query = useDocuments(values);
  const facets = query.data?.facets;
  const filtering = (["q", "category", "type", "year"] as const).some((key) => values[key] !== defaults[key]);

  return (
    <PageShell title="Dokumen" description={`Dokumen resmi ${name}.`}>
      <PageHero
        config={{
          title: "Dokumen cabang",
          description: "Dokumen organisasi, pedoman klinis, dan formulir administratif yang dibagikan oleh sekretariat.",
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Dokumen" }],
          stats: query.data?.stats,
        }}
      />

      <SectionShell className="[&>div]:!pt-0">
        <div id="list-dokumen" className="space-y-4">
          <FilterBar
            query={search}
            onQueryChange={setSearch}
            queryPlaceholder="Cari judul dokumen..."
            filters={[
              { key: "category", label: "Kategori", value: values.category, onChange: (v) => setFilter("category", v), options: documentCategories },
              { key: "type", label: "Tipe", value: values.type, onChange: (v) => setFilter("type", v), options: facetOptions(facets?.types ?? [], values.type, (v) => v.toUpperCase()) },
              { key: "year", label: "Tahun", value: values.year, onChange: (v) => setFilter("year", v), options: facetOptions(facets?.years ?? [], values.year) },
            ]}
            sortOptions={[
              { label: "Terbaru", value: "newest" },
              { label: "Terlama", value: "oldest" },
              { label: "A-Z", value: "az" },
            ]}
            sortValue={values.sort}
            onSortChange={(v) => setFilter("sort", v)}
            onReset={reset}
          />

          <QueryView query={query}>
            {({ data, meta }) => (
              <>
                <ResultMeta total={meta.total} shown={data.length} label="dokumen" />

                {data.length === 0 ? (
                  filtering ? (
                    <EmptyState title="Dokumen tidak ditemukan" description="Tidak ada arsip yang cocok dengan filter saat ini." actionLabel="Reset Filter" onAction={reset} />
                  ) : (
                    <EmptyState title="Belum ada dokumen" description="Dokumen akan tampil setelah dibagikan oleh sekretariat." />
                  )
                ) : (
                  <ul className="border-t-2 border-garis">
                    {data.map((doc) => (
                      <li key={doc.id} className="flex flex-col gap-3 border-b-2 border-garis py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                        <div className="min-w-0">
                          <h2 className="text-xl [overflow-wrap:anywhere]">{doc.title}</h2>
                          <p className="mt-1 text-sm text-redup">
                            {[doc.categoryLabel, doc.fileType?.toUpperCase(), formatFileSize(doc.fileSize), doc.version, formatDate(doc.date)]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                        </div>
                        <SmartLink href={doc.downloadUrl} aria-label={`Unduh ${doc.title}`} className="tombol tombol-wulung shrink-0 self-start sm:self-center">
                          <Download size={17} aria-hidden />
                          Unduh
                        </SmartLink>
                      </li>
                    ))}
                  </ul>
                )}

                <Pagination page={meta.page} lastPage={meta.lastPage} onChange={(page) => setValue("page", String(page))} />
              </>
            )}
          </QueryView>
        </div>

        <div className="mt-10 rounded-3xl bg-kunyit p-7">
          <h2 className="text-2xl">Tidak menemukan dokumennya?</h2>
          <p className="mt-2 max-w-[52ch]">Ajukan dokumen untuk kebutuhan legal, audit, atau kerja sama eksternal.</p>
          <SmartLink href="/kontak?topic=dokumen" className="tombol tombol-wulung mt-4">
            Ajukan dokumen
          </SmartLink>
        </div>
      </SectionShell>
    </PageShell>
  );
}
