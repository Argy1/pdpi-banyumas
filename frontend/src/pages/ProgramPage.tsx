import { useState } from "react";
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

const pilar = ["Pendidikan", "Ilmiah", "Pengabdian", "Kemitraan"];

type Tab = "katalog" | "roadmap" | "impact";

const detailFields = [
  ["output", "Output"],
  ["outcome", "Outcome"],
  ["beneficiary", "Penerima"],
] as const;

const tonaStatus: Record<string, string> = {
  berjalan: "bg-kunyit-muda text-kunyit-tua",
  rencana: "bg-wedelan-pucat text-wedelan",
  selesai: "bg-abu text-redup",
};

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
            options: [{ label: "Semua", value: "all" }, ...pilar.map((item) => ({ label: item, value: item }))],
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
        <ul className="border-t-2 border-garis">
          {filtered.map((item) => (
            <li key={item.id} className="border-b-2 border-garis py-5">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <h2 className="text-2xl">{item.title}</h2>
                <span className={`cap ${tonaStatus[item.status] ?? "bg-abu text-redup"}`}>Status {item.statusLabel}</span>
              </div>
              <p className="mt-1 text-redup">Pilar {item.pillar}</p>
              <dl className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-3">
                {detailFields.map(([field, label]) =>
                  item[field] ? (
                    <div key={field}>
                      <dt className="text-sm text-redup">{label}</dt>
                      <dd>{item[field]}</dd>
                    </div>
                  ) : null,
                )}
              </dl>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Roadmap({ items }: { items: RoadmapItem[] }) {
  const years = Array.from(new Set(items.map((item) => item.year)));

  return (
    <div className="space-y-9">
      {years.map((year) => (
        <div key={year}>
          <h2 className="text-3xl text-soga">{year}</h2>
          <ul className="mt-3 border-t-2 border-garis">
            {items
              .filter((item) => item.year === year)
              .map((item) => (
                <li key={item.id} className="grid gap-2 border-b-2 border-garis py-4 sm:grid-cols-[9rem_1fr_auto] sm:items-baseline sm:gap-6">
                  <p className="font-judul text-lg font-extrabold">Triwulan {item.quarter}</p>
                  <p>{item.task}</p>
                  <span className={`cap justify-self-start ${tonaStatus[item.status] ?? "bg-abu text-redup"}`}>{item.statusLabel}</span>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function ImpactTable({ programs }: { programs: Program[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border-2 border-garis bg-white">
      {/* Di layar kecil tiap baris ditumpuk supaya tidak ada kolom yang terpotong. */}
      <table className="block w-full text-left md:table">
        <thead className="hidden bg-wulung text-white md:table-header-group">
          <tr>
            <th className="px-4 py-3">Program</th>
            <th className="px-4 py-3">Output</th>
            <th className="px-4 py-3">Outcome</th>
            <th className="px-4 py-3">Penerima Manfaat</th>
          </tr>
        </thead>
        <tbody className="block md:table-row-group">
          {programs.map((item) => (
            <tr key={item.id} className="block border-t-2 border-garis py-2 md:table-row md:py-0">
              <td className="block px-4 py-1 font-bold md:table-cell md:py-3">{item.title}</td>
              {detailFields.map(([field, label]) => (
                <td key={field} className="block px-4 py-1 text-redup md:table-cell md:py-3">
                  <span className="font-bold md:hidden">{label}: </span>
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
    { id: "katalog" as const, label: "Katalog Program" },
    ...(roadmap.length ? [{ id: "roadmap" as const, label: "Peta Jalan" }] : []),
    ...(programs.length ? [{ id: "impact" as const, label: "Matriks Dampak" }] : []),
  ];
  const tab = tabs.some((item) => item.id === activeTab) ? activeTab : "katalog";

  return (
    <PageShell title="Program Kerja" description={`Program kerja ${name}.`}>
      <PageHero
        config={{
          title: "Program kerja",
          description: "Program disusun berdasarkan empat pilar: Pendidikan, Ilmiah, Pengabdian, dan Kemitraan.",
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Profil", href: "/tentang" }, { label: "Program Kerja" }],
          stats,
          secondaryCta: { label: "Kolaborasi program", href: "/kontak?topic=kolaborasi" },
        }}
      />

      <SectionShell className="[&>div]:!pt-0">
        {tabs.length > 1 ? (
          <div className="mb-6 flex flex-wrap gap-2.5">
            {tabs.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={tab === item.id}
                onClick={() => setActiveTab(item.id)}
                className={`tombol ${tab === item.id ? "tombol-wulung" : "tombol-garis"}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        ) : null}

        <div id="katalog">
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
