import { Download, Eye, FileSpreadsheet, FileText, RefreshCw } from "lucide-react";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { FilterBar } from "@/components/pdpi/FilterBar";
import { ResultMeta } from "@/components/pdpi/ResultMeta";
import { EmptyState } from "@/components/pdpi/EmptyState";
import { documentItems } from "@/data/pdpiMockData";
import { matchesQuery, pageCount, paginate, sortByDate } from "@/lib/pdpi-data-utils";
import { useUrlQueryState } from "@/hooks/use-url-query-state";

const defaults = {
  q: "",
  category: "all",
  type: "all",
  year: "all",
  sort: "newest",
  page: "1",
};

export default function DokumenPage() {
  const { values, setValue, reset } = useUrlQueryState(defaults);
  const perPage = 5;

  const filtered = documentItems
    .filter((item) => matchesQuery(`${item.title} ${item.category} ${item.fileType}`, values.q))
    .filter((item) => values.category === "all" || item.category === values.category)
    .filter((item) => values.type === "all" || item.fileType === values.type)
    .filter((item) => values.year === "all" || item.year === values.year);

  const sorted =
    values.sort === "az"
      ? [...filtered].sort((a, b) => a.title.localeCompare(b.title))
      : sortByDate(filtered.map((d) => ({ ...d, date: d.updatedAt })), values.sort === "oldest" ? "oldest" : "newest");

  const totalPages = pageCount(sorted.length, perPage);
  const currentPage = Math.min(Math.max(Number(values.page) || 1, 1), totalPages);
  const paged = paginate(sorted, currentPage, perPage);

  return (
    <PageShell>
      <PageHero
        config={{
          label: "Dokumen",
          title: "Pusat Dokumen dan Arsip Resmi Cabang",
          description: "Semua dokumen organisasi, pedoman klinis, dan formulir administratif terintegrasi dalam satu portal.",
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Dokumen" }],
          stats: [
            { label: "Total Dokumen", value: 110, suffix: "+" },
            { label: "Pedoman Klinis", value: 24 },
            { label: "Form Aktif", value: 12 },
            { label: "Update Bulanan", value: 18 },
          ],
          cta: { label: "Akses Dokumen Penting", href: "#list-dokumen" },
          secondaryCta: { label: "Ajukan Dokumen", href: "/kontak" },
        }}
        tickerItems={["Arsip diperbarui berkala oleh sekretariat", "Versi dokumen ditandai untuk audit internal", "Unduh dan pratinjau tersedia"]}
      />

      <SectionShell tone="ivory">
        <div id="list-dokumen" className="space-y-4">
          <FilterBar
            query={values.q}
            onQueryChange={(v) => {
              setValue("q", v);
              setValue("page", "1");
            }}
            queryPlaceholder="Cari judul dokumen atau kategori..."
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
                  { label: "Tata Kelola", value: "tata-kelola" },
                  { label: "Klinis", value: "klinis" },
                  { label: "Administratif", value: "administratif" },
                  { label: "Laporan", value: "laporan" },
                ],
              },
              {
                key: "type",
                label: "Tipe",
                value: values.type,
                onChange: (v) => {
                  setValue("type", v);
                  setValue("page", "1");
                },
                options: [
                  { label: "Semua", value: "all" },
                  { label: "PDF", value: "pdf" },
                  { label: "DOC", value: "doc" },
                ],
              },
              {
                key: "year",
                label: "Tahun",
                value: values.year,
                onChange: (v) => {
                  setValue("year", v);
                  setValue("page", "1");
                },
                options: [
                  { label: "Semua", value: "all" },
                  { label: "2026", value: "2026" },
                  { label: "2025", value: "2025" },
                  { label: "2024", value: "2024" },
                ],
              },
            ]}
            sortOptions={[
              { label: "Terbaru", value: "newest" },
              { label: "Terlama", value: "oldest" },
              { label: "A-Z", value: "az" },
            ]}
            sortValue={values.sort}
            onSortChange={(v) => setValue("sort", v)}
            onReset={reset}
          />

          <ResultMeta total={sorted.length} shown={paged.length} label="dokumen" />

          {paged.length === 0 ? (
            <EmptyState
              title="Dokumen tidak ditemukan"
              description="Tidak ada arsip yang cocok dengan filter saat ini."
              actionLabel="Reset Filter"
              onAction={reset}
            />
          ) : (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-dark">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Dokumen</th>
                    <th className="px-4 py-3 font-semibold">Kategori</th>
                    <th className="px-4 py-3 font-semibold">Meta</th>
                    <th className="px-4 py-3 font-semibold">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {paged.map((doc) => (
                    <tr key={doc.id} className="border-t border-slate-100">
                      <td className="px-4 py-3">
                        <p className="font-semibold text-slate-dark">{doc.title}</p>
                        <p className="text-xs text-slate-light">Update {new Date(doc.updatedAt).toLocaleDateString("id-ID")}</p>
                      </td>
                      <td className="px-4 py-3 capitalize text-slate-brand">{doc.category.replace("-", " ")}</td>
                      <td className="px-4 py-3 text-slate-brand">
                        {doc.fileType.toUpperCase()} • {doc.size} • {doc.version}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <a href={doc.fileHref} className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-dark">
                            <Eye size={12} />
                            Lihat
                          </a>
                          <a href={doc.fileHref} className="inline-flex items-center gap-1 rounded-lg bg-navy px-2.5 py-1 text-xs font-semibold text-white">
                            <Download size={12} />
                            Unduh
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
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

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <p className="inline-flex items-center gap-1 font-semibold text-navy">
                <FileSpreadsheet size={16} />
                Permintaan Dokumen Khusus
              </p>
              <p className="mt-1 text-sm text-slate-brand">Ajukan dokumen untuk kebutuhan legal, audit, atau kerja sama eksternal.</p>
              <a href="/kontak" className="mt-3 inline-flex rounded-lg bg-navy px-3 py-2 text-xs font-semibold text-white">
                Ajukan Sekarang
              </a>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <p className="inline-flex items-center gap-1 font-semibold text-navy">
                <RefreshCw size={16} />
                Sinkronisasi Arsip
              </p>
              <p className="mt-1 text-sm text-slate-brand">Data arsip tersinkronisasi berkala agar versi dokumen tetap mutakhir.</p>
              <p className="mt-3 inline-flex rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-dark">Pembaruan terakhir: hari ini</p>
            </div>
          </div>
        </div>
      </SectionShell>
    </PageShell>
  );
}
