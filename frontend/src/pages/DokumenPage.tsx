import { Download, FileSpreadsheet } from "lucide-react";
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
          label: "Dokumen",
          title: "Pusat Dokumen dan Arsip Resmi Cabang",
          description: "Dokumen organisasi, pedoman klinis, dan formulir administratif yang dibagikan oleh sekretariat.",
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Dokumen" }],
          stats: query.data?.stats,
          cta: { label: "Lihat Daftar Dokumen", href: "#list-dokumen" },
          secondaryCta: { label: "Ajukan Dokumen", href: "/kontak?topic=dokumen" },
        }}
      />

      <SectionShell tone="ivory">
        <div id="list-dokumen" className="scroll-mt-28 space-y-4">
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
                  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
                    {/* Di layar kecil tiap baris ditumpuk supaya tombol aksi tidak terpotong. */}
                    <table className="block w-full text-left text-sm md:table">
                      <thead className="hidden bg-slate-50 text-slate-dark md:table-header-group">
                        <tr>
                          <th className="px-4 py-3 font-semibold">Dokumen</th>
                          <th className="px-4 py-3 font-semibold">Kategori</th>
                          <th className="px-4 py-3 font-semibold">Berkas</th>
                          <th className="px-4 py-3 font-semibold">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="block md:table-row-group">
                        {data.map((doc) => (
                          <tr key={doc.id} className="block border-t border-slate-100 py-2 md:table-row md:py-0">
                            <td className="block px-4 py-1 md:table-cell md:py-3">
                              <p className="font-semibold text-slate-dark">{doc.title}</p>
                              <p className="text-xs text-slate-light">{formatDate(doc.date)}</p>
                            </td>
                            <td className="block px-4 py-1 text-slate-brand md:table-cell md:py-3">{doc.categoryLabel}</td>
                            <td className="block px-4 py-1 text-slate-brand md:table-cell md:py-3">
                              {[doc.fileType?.toUpperCase(), formatFileSize(doc.fileSize), doc.version].filter(Boolean).join(" • ")}
                            </td>
                            <td className="block px-4 py-2 md:table-cell md:py-3">
                              <SmartLink href={doc.downloadUrl} aria-label={`Unduh ${doc.title}`} className="inline-flex items-center gap-1 rounded-lg bg-navy px-2.5 py-1 text-xs font-semibold text-white">
                                <Download size={12} aria-hidden />
                                Unduh
                              </SmartLink>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                <Pagination page={meta.page} lastPage={meta.lastPage} onChange={(page) => setValue("page", String(page))} />
              </>
            )}
          </QueryView>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <p className="inline-flex items-center gap-1 font-semibold text-navy">
              <FileSpreadsheet size={16} aria-hidden />
              Permintaan Dokumen Khusus
            </p>
            <p className="mt-1 text-sm text-slate-brand">Ajukan dokumen untuk kebutuhan legal, audit, atau kerja sama eksternal.</p>
            <SmartLink href="/kontak?topic=dokumen" className="mt-3 inline-flex rounded-lg bg-navy px-3 py-2 text-xs font-semibold text-white">
              Ajukan Sekarang
            </SmartLink>
          </div>
        </div>
      </SectionShell>
    </PageShell>
  );
}
