import { useState } from "react";
import { Activity, ArrowRight, BriefcaseBusiness, FlaskConical, GraduationCap, LayoutGrid } from "lucide-react";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { FilterBar } from "@/components/pdpi/FilterBar";
import { ResultMeta } from "@/components/pdpi/ResultMeta";
import { EmptyState } from "@/components/pdpi/EmptyState";
import { QueryView } from "@/components/pdpi/DataState";
import { usePrograms, useSiteName, useStats } from "@/hooks/use-api";
import type { Program, RoadmapItem } from "@/lib/api";
import { matchesQuery } from "@/lib/pdpi-data-utils";

const pillarIcons: Record<string, typeof GraduationCap> = {
  Pendidikan: GraduationCap,
  Ilmiah: FlaskConical,
  Pengabdian: Activity,
  Kemitraan: BriefcaseBusiness,
};

type Tab = "katalog" | "roadmap" | "impact";

const detailFields = [
  ["output", "Output"],
  ["outcome", "Outcome"],
  ["beneficiary", "Penerima"],
] as const;

function Catalogue({ programs }: { programs: Program[] }) {
  const [query, setQuery] = useState("");
  const [pillar, setPillar] = useState("all");
  const [status, setStatus] = useState("all");

  const filtered = programs
    .filter((item) => matchesQuery(`${item.title} ${item.pillar} ${item.beneficiary ?? ""}`, query))
    .filter((item) => pillar === "all" || item.pillar === pillar)
    .filter((item) => status === "all" || item.status === status);

  const reset = () => {
    setQuery("");
    setPillar("all");
    setStatus("all");
  };

  if (!programs.length) {
    return <EmptyState title="Program belum dipublikasikan" description="Program kerja akan tampil setelah ditetapkan oleh pengurus." />;
  }

  return (
    <div className="space-y-4">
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
            options: [{ label: "Semua", value: "all" }, ...Object.keys(pillarIcons).map((item) => ({ label: item, value: item }))],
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

      <ResultMeta total={programs.length} shown={filtered.length} label="program" />

      {filtered.length === 0 ? (
        <EmptyState title="Program tidak ditemukan" description="Coba ubah kata kunci atau filter pilar/status." actionLabel="Reset Filter" onAction={reset} />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((item) => {
            const Icon = pillarIcons[item.pillar] ?? LayoutGrid;
            return (
              <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:-translate-y-1 hover:shadow-card">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal/12 text-teal">
                  <Icon size={18} aria-hidden />
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-navy">{item.title}</h3>
                <p className="mt-1 text-sm text-slate-brand">
                  Pilar {item.pillar} • Status {item.statusLabel}
                </p>
                <div className="mt-4 grid gap-2 sm:grid-cols-3">
                  {detailFields.map(([field, label]) =>
                    item[field] ? (
                      <div key={field} className="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-dark">
                        {label}: {item[field]}
                      </div>
                    ) : null,
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Roadmap({ items }: { items: RoadmapItem[] }) {
  const years = Array.from(new Set(items.map((item) => item.year)));

  return (
    <div className="space-y-8">
      {years.map((year) => (
        <div key={year}>
          <h2 className="font-display text-2xl font-bold text-navy">{year}</h2>
          <div className="mt-3 grid gap-3">
            {items
              .filter((item) => item.year === year)
              .map((item) => (
                <div key={item.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center justify-between">
                    <p className="font-display text-xl font-bold text-navy">Triwulan {item.quarter}</p>
                    <span className="rounded-full border border-teal/35 bg-teal/12 px-3 py-1 text-xs text-teal">{item.statusLabel}</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-brand">{item.task}</p>
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ImpactTable({ programs }: { programs: Program[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
      {/* Di layar kecil tiap baris ditumpuk supaya tidak ada kolom yang terpotong. */}
      <table className="block w-full text-left text-sm md:table">
        <thead className="hidden bg-slate-50 md:table-header-group">
          <tr>
            <th className="px-4 py-3 font-semibold text-slate-dark">Program</th>
            <th className="px-4 py-3 font-semibold text-slate-dark">Output</th>
            <th className="px-4 py-3 font-semibold text-slate-dark">Outcome</th>
            <th className="px-4 py-3 font-semibold text-slate-dark">Penerima Manfaat</th>
          </tr>
        </thead>
        <tbody className="block md:table-row-group">
          {programs.map((item) => (
            <tr key={item.id} className="block border-t border-slate-100 py-2 md:table-row md:py-0">
              <td className="block px-4 py-1 font-semibold text-slate-dark md:table-cell md:py-3 md:font-normal">{item.title}</td>
              {detailFields.map(([field, label]) => (
                <td key={field} className="block px-4 py-1 text-slate-brand md:table-cell md:py-3">
                  <span className="font-semibold md:hidden">{label}: </span>
                  {item[field] || "-"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ProgramPage() {
  const name = useSiteName();
  const query = usePrograms();
  const extraStats = useStats("program").data ?? [];
  const [activeTab, setActiveTab] = useState<Tab>("katalog");

  const programs = query.data?.programs ?? [];
  const roadmap = query.data?.roadmap ?? [];

  const stats = [
    ...(programs.length
      ? [
          { label: "Program", value: programs.length },
          { label: "Sedang Berjalan", value: programs.filter((item) => item.status === "berjalan").length },
        ]
      : []),
    ...extraStats,
  ];

  const tabs = [
    { id: "katalog" as const, label: "Katalog Program", icon: LayoutGrid },
    ...(roadmap.length ? [{ id: "roadmap" as const, label: "Roadmap", icon: ArrowRight }] : []),
    ...(programs.length ? [{ id: "impact" as const, label: "Matriks Dampak", icon: Activity }] : []),
  ];
  const tab = tabs.some((item) => item.id === activeTab) ? activeTab : "katalog";

  return (
    <PageShell title="Program Kerja" description={`Program kerja ${name}.`}>
      <PageHero
        config={{
          label: "Program",
          title: `Program Kerja ${name}`,
          description: "Program disusun berdasarkan empat pilar: Pendidikan, Ilmiah, Pengabdian, dan Kemitraan.",
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Program" }],
          stats,
          cta: { label: "Jelajahi Katalog", href: "#katalog" },
          secondaryCta: { label: "Kolaborasi Program", href: "/kontak?topic=kolaborasi" },
        }}
      />

      {tabs.length > 1 ? (
        <SectionShell tone="white">
          <div className="flex flex-wrap gap-2">
            {tabs.map((item) => {
              const Icon = item.icon;
              const isActive = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveTab(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
                    isActive ? "bg-navy text-white" : "border border-slate-200 bg-white text-slate-dark hover:border-teal/35 hover:text-teal"
                  }`}
                >
                  <Icon size={14} aria-hidden />
                  {item.label}
                </button>
              );
            })}
          </div>
        </SectionShell>
      ) : null}

      <SectionShell tone="ivory">
        <div id="katalog" className="scroll-mt-28">
          <QueryView query={query}>
            {() =>
              tab === "roadmap" ? <Roadmap items={roadmap} /> : tab === "impact" ? <ImpactTable programs={programs} /> : <Catalogue programs={programs} />
            }
          </QueryView>
        </div>
      </SectionShell>
    </PageShell>
  );
}
