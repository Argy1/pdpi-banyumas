import { BadgeCheck, FileCheck2, UserCircle2 } from "lucide-react";
import { useMemo, useState } from "react";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { FilterBar } from "@/components/pdpi/FilterBar";
import { ResultMeta } from "@/components/pdpi/ResultMeta";
import { EmptyState } from "@/components/pdpi/EmptyState";
import { pengurusDirectory, pengurusSkPeriod, pengurusStructured } from "@/data/pengurusSkData";
import { matchesQuery } from "@/lib/pdpi-data-utils";

export default function PengurusPage() {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("all");
  const [division, setDivision] = useState("all");
  const [period, setPeriod] = useState("all");

  const filtered = pengurusDirectory
    .filter((item) => matchesQuery(`${item.name} ${item.role} ${item.division} ${item.city} ${item.group}`, query))
    .filter((item) => role === "all" || item.role === role)
    .filter((item) => division === "all" || item.division === division)
    .filter((item) => period === "all" || item.period === period);

  const uniqueRoles = useMemo(() => Array.from(new Set(pengurusDirectory.map((item) => item.role))), []);
  const uniqueDivisions = useMemo(() => Array.from(new Set(pengurusDirectory.map((item) => item.division))), []);

  const groupedFiltered = useMemo(
    () =>
      pengurusStructured
        .map((group) => ({
          group: group.group,
          entries: filtered.filter((item) => item.group === group.group),
        }))
        .filter((group) => group.entries.length > 0),
    [filtered],
  );

  const bidangCount = pengurusStructured.filter((group) => group.group.startsWith("Bidang")).length;
  const advisorCount = pengurusStructured.find((group) => group.group === "Penasihat")?.entries.length ?? 0;
  const ketuaCabang = pengurusDirectory.find((item) => item.role === "Ketua")?.name ?? "-";

  const reset = () => {
    setQuery("");
    setRole("all");
    setDivision("all");
    setPeriod("all");
  };

  return (
    <PageShell>
      <PageHero
        config={{
          label: "Kepengurusan",
          title: "Struktur Pengurus PDPI Cabang Surakarta",
          description: "Daftar resmi pengurus masa bakti 2025-2028 berdasarkan SK No. 141/SR/SK-XX/PP-PDP/IV/2025.",
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Pengurus" }],
          stats: [
            { label: "Pengurus Aktif", value: pengurusDirectory.length },
            { label: "Bidang Kerja", value: bidangCount },
            { label: "Penasihat", value: advisorCount },
            { label: "Masa Bakti", value: 2025, suffix: "-2028" },
          ],
          cta: { label: "Lihat Direktori", href: "#direktori" },
        }}
        tickerItems={[
          `Periode kepengurusan ${pengurusSkPeriod}`,
          "Data pengurus bersumber dari lampiran SK 141",
          "Struktur mencakup pengurus inti, penasihat, dan bidang",
        ]}
      />

      <SectionShell tone="white">
        <div className="grid gap-5 lg:grid-cols-[6fr_6fr]">
          <div className="rounded-2xl border border-slate-200 bg-ivory p-5 shadow-soft">
            <p className="section-label">
              <span className="h-px w-5 bg-teal" />
              Ketua Cabang
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy">{ketuaCabang}</h2>
            <p className="mt-2 text-sm text-slate-brand">
              Struktur kepengurusan periode {pengurusSkPeriod} mengacu pada keputusan Pengurus Pusat PDPI untuk memperkuat tata kelola, pendidikan, dan kolaborasi layanan respirasi di Surakarta.
            </p>
            <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
              <p className="inline-flex items-center gap-1 text-sm font-semibold text-teal">
                <FileCheck2 size={15} />
                Status Legalitas Kepengurusan
              </p>
              <p className="mt-1 text-sm text-slate-brand">SK resmi telah ditetapkan pada 21 April 2025 dan berlaku aktif.</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
            <p className="section-label">
              <span className="h-px w-5 bg-teal" />
              Struktur Organisasi
            </p>
            <div className="mt-4 grid gap-3">
              {[
                "Penasihat",
                "Pengurus Inti",
                "Bidang Ilmiah",
                "Bidang Kesejahteraan & Pembinaan Anggota",
                "Bidang Pengabdian Masyarakat",
                "Bidang Hubungan Masyarakat",
                "Bidang Etika, Hukum, dan Pembelaan Anggota",
              ].map((node, index) => (
                <div key={node} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-dark">
                  {index + 1}. {node}
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionShell>

      <SectionShell tone="ivory">
        <div id="direktori" className="space-y-4">
          <FilterBar
            query={query}
            onQueryChange={setQuery}
            queryPlaceholder="Cari nama pengurus, role, bidang..."
            filters={[
              {
                key: "role",
                label: "Role",
                value: role,
                onChange: setRole,
                options: [{ label: "Semua", value: "all" }, ...uniqueRoles.map((item) => ({ label: item, value: item }))],
              },
              {
                key: "division",
                label: "Bidang",
                value: division,
                onChange: setDivision,
                options: [{ label: "Semua", value: "all" }, ...uniqueDivisions.map((item) => ({ label: item, value: item }))],
              },
              {
                key: "period",
                label: "Periode",
                value: period,
                onChange: setPeriod,
                options: [
                  { label: "Semua", value: "all" },
                  { label: pengurusSkPeriod, value: pengurusSkPeriod },
                ],
              },
            ]}
            onReset={reset}
          />

          <ResultMeta total={pengurusDirectory.length} shown={filtered.length} label="pengurus" />

          {filtered.length === 0 ? (
            <EmptyState title="Data pengurus tidak ditemukan" description="Coba ubah kata kunci atau filter direktori." actionLabel="Reset Filter" onAction={reset} />
          ) : (
            <>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filtered.map((item) => (
                  <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:-translate-y-1 hover:shadow-card">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal/10 text-teal">
                      <UserCircle2 size={18} />
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-navy">{item.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-slate-dark">{item.role}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-brand">{item.division}</span>
                      <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-brand">{item.city}</span>
                      <span className="rounded-full border border-teal/30 bg-teal/10 px-3 py-1 text-xs text-teal">{item.period}</span>
                    </div>
                  </article>
                ))}
              </div>

              <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
                <p className="section-label">
                  <span className="h-px w-5 bg-teal" />
                  Susunan Lengkap per Bidang
                </p>
                <div className="grid gap-4 md:grid-cols-2">
                  {groupedFiltered.map((group) => (
                    <div key={group.group} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <p className="mb-2 font-display text-lg font-bold text-navy">{group.group}</p>
                      <ul className="space-y-1.5 text-sm text-slate-dark">
                        {group.entries.map((entry) => (
                          <li key={entry.id}>
                            <span className="font-semibold">{entry.role}:</span> {entry.name}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </SectionShell>

      <SectionShell tone="dark">
        <div className="grid gap-4 md:grid-cols-4">
          {[
            ["Pengurus Inti", "Mengelola arah organisasi dan pelaksanaan mandat masa bakti."],
            ["Bidang Program", "Menggerakkan agenda ilmiah, pengabdian, dan pembinaan anggota."],
            ["Bidang Etika/Hukum", "Menjaga etika profesi, perlindungan anggota, dan tata kelola."],
            ["Penasihat", "Memberikan arahan strategis dari senior pulmonologi cabang."],
          ].map(([title, desc]) => (
            <div key={title} className="rounded-2xl border border-white/12 bg-white/8 p-4">
              <p className="inline-flex items-center gap-1 text-sm font-semibold text-white">
                <BadgeCheck size={14} className="text-teal-bright" />
                {title}
              </p>
              <p className="mt-2 text-sm text-white/72">{desc}</p>
            </div>
          ))}
        </div>
      </SectionShell>
    </PageShell>
  );
}
