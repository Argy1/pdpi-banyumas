import { useMemo, useState } from "react";
import { Activity, ArrowRight, BriefcaseBusiness, FlaskConical, GraduationCap, LayoutGrid } from "lucide-react";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { FilterBar } from "@/components/pdpi/FilterBar";
import { ResultMeta } from "@/components/pdpi/ResultMeta";
import { EmptyState } from "@/components/pdpi/EmptyState";
import { programItems } from "@/data/pdpiMockData";
import { matchesQuery } from "@/lib/pdpi-data-utils";

const pillarIcons: Record<string, typeof GraduationCap> = {
  Pendidikan: GraduationCap,
  Ilmiah: FlaskConical,
  Pengabdian: Activity,
  Kemitraan: BriefcaseBusiness,
};

const roadmap = [
  { quarter: "Q1", status: "Selesai", task: "Pemetaan kebutuhan anggota dan baseline indikator." },
  { quarter: "Q2", status: "Berjalan", task: "Implementasi pelatihan inti dan forum ilmiah rutin." },
  { quarter: "Q3", status: "Berjalan", task: "Ekspansi pengabdian masyarakat dan advokasi daerah." },
  { quarter: "Q4", status: "Rencana", task: "Evaluasi dampak tahunan dan penyusunan rencana 2027." },
];

export default function ProgramPage() {
  const [query, setQuery] = useState("");
  const [pillar, setPillar] = useState("all");
  const [status, setStatus] = useState("all");
  const [activeTab, setActiveTab] = useState<"katalog" | "roadmap" | "impact">("katalog");

  const filtered = useMemo(
    () =>
      programItems
        .filter((item) => matchesQuery(`${item.title} ${item.pillar} ${item.beneficiary}`, query))
        .filter((item) => pillar === "all" || item.pillar === pillar)
        .filter((item) => status === "all" || item.status === status),
    [query, pillar, status],
  );

  const reset = () => {
    setQuery("");
    setPillar("all");
    setStatus("all");
  };

  return (
    <PageShell>
      <PageHero
        config={{
          label: "Program",
          title: "Katalog Program Strategis PDPI Surakarta",
          description: "Program disusun berdasarkan 4 pilar utama dengan indikator hasil yang terukur untuk anggota, institusi, dan masyarakat.",
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Program" }],
          stats: [
            { label: "Program Aktif", value: 28 },
            { label: "Pilar Utama", value: 4 },
            { label: "Kolaborator", value: 40, suffix: "+" },
            { label: "Penerima Manfaat", value: 8000, suffix: "+" },
          ],
          cta: { label: "Jelajahi Katalog", href: "#katalog" },
          secondaryCta: { label: "Kolaborasi Program", href: "/kontak" },
        }}
        tickerItems={["Pilar program: Pendidikan • Ilmiah • Pengabdian • Kemitraan", "Evaluasi indikator dilakukan triwulanan", "Roadmap 2026 aktif berjalan"]}
      />

      <SectionShell tone="white">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "katalog", label: "Katalog Program", icon: LayoutGrid },
            { id: "roadmap", label: "Roadmap", icon: ArrowRight },
            { id: "impact", label: "Impact Matrix", icon: Activity },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
                  isActive ? "bg-navy text-white" : "border border-slate-200 bg-white text-slate-dark hover:border-teal/30 hover:text-teal"
                }`}
              >
                <Icon size={14} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </SectionShell>

      {activeTab === "katalog" ? (
        <SectionShell tone="ivory">
          <div id="katalog" className="space-y-4">
            <FilterBar
              query={query}
              onQueryChange={setQuery}
              queryPlaceholder="Cari judul program atau penerima manfaat..."
              filters={[
                {
                  key: "pillar",
                  label: "Pilar",
                  value: pillar,
                  onChange: setPillar,
                  options: [
                    { label: "Semua", value: "all" },
                    { label: "Pendidikan", value: "Pendidikan" },
                    { label: "Ilmiah", value: "Ilmiah" },
                    { label: "Pengabdian", value: "Pengabdian" },
                    { label: "Kemitraan", value: "Kemitraan" },
                  ],
                },
                {
                  key: "status",
                  label: "Status",
                  value: status,
                  onChange: setStatus,
                  options: [
                    { label: "Semua", value: "all" },
                    { label: "Berjalan", value: "berjalan" },
                    { label: "Rencana", value: "rencana" },
                    { label: "Selesai", value: "selesai" },
                  ],
                },
              ]}
              onReset={reset}
            />

            <ResultMeta total={programItems.length} shown={filtered.length} label="program" />

            {filtered.length === 0 ? (
              <EmptyState title="Program tidak ditemukan" description="Coba ubah kata kunci atau filter pilar/status." actionLabel="Reset Filter" onAction={reset} />
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {filtered.map((item) => {
                  const Icon = pillarIcons[item.pillar];
                  return (
                    <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:-translate-y-1 hover:shadow-card">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal/10 text-teal">
                        <Icon size={18} />
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-bold text-navy">{item.title}</h3>
                      <p className="mt-1 text-sm text-slate-brand">
                        Pilar {item.pillar} • Status {item.status}
                      </p>
                      <div className="mt-4 grid gap-2 sm:grid-cols-3">
                        <div className="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-dark">Output: {item.output}</div>
                        <div className="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-dark">Outcome: {item.outcome}</div>
                        <div className="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-dark">Penerima: {item.beneficiary}</div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </SectionShell>
      ) : null}

      {activeTab === "roadmap" ? (
        <SectionShell tone="ivory">
          <div className="grid gap-3">
            {roadmap.map((item) => (
              <div key={item.quarter} className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
                <div className="flex items-center justify-between">
                  <p className="font-display text-xl font-bold text-navy">{item.quarter}</p>
                  <span className="rounded-full border border-teal/30 bg-teal/10 px-3 py-1 text-xs text-teal">{item.status}</span>
                </div>
                <p className="mt-2 text-sm text-slate-brand">{item.task}</p>
              </div>
            ))}
          </div>
        </SectionShell>
      ) : null}

      {activeTab === "impact" ? (
        <SectionShell tone="ivory">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-dark">Program</th>
                  <th className="px-4 py-3 font-semibold text-slate-dark">Output</th>
                  <th className="px-4 py-3 font-semibold text-slate-dark">Outcome</th>
                  <th className="px-4 py-3 font-semibold text-slate-dark">Penerima Manfaat</th>
                </tr>
              </thead>
              <tbody>
                {programItems.map((item) => (
                  <tr key={item.id} className="border-t border-slate-100">
                    <td className="px-4 py-3 text-slate-dark">{item.title}</td>
                    <td className="px-4 py-3 text-slate-brand">{item.output}</td>
                    <td className="px-4 py-3 text-slate-brand">{item.outcome}</td>
                    <td className="px-4 py-3 text-slate-brand">{item.beneficiary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionShell>
      ) : null}
    </PageShell>
  );
}
