import { BadgeCheck, Download, FileCheck2, UserCircle2 } from "lucide-react";
import { useState } from "react";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { FilterBar } from "@/components/pdpi/FilterBar";
import { ResultMeta } from "@/components/pdpi/ResultMeta";
import { EmptyState } from "@/components/pdpi/EmptyState";
import { QueryView } from "@/components/pdpi/DataState";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { useManagement, useSiteName } from "@/hooks/use-api";
import type { ManagementPeriod, Stat } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { groupByDivision, matchesQuery } from "@/lib/pdpi-data-utils";

const roleNotes = [
  ["Pengurus Inti", "Mengelola arah organisasi dan pelaksanaan mandat masa bakti."],
  ["Bidang Kerja", "Menggerakkan agenda ilmiah, pengabdian, dan pembinaan anggota."],
  ["Tata Kelola", "Menjaga etika profesi, perlindungan anggota, dan administrasi organisasi."],
];

/** Angka dihitung dari susunan pengurus; angka tambahan dari panel admin menyusul di belakangnya. */
function heroStats(period: ManagementPeriod | null | undefined, extra: Stat[]) {
  if (!period?.members.length) return extra;

  const divisions = groupByDivision(period.members).filter((group) => !/^(pengurus inti|penasihat)$/i.test(group.division));

  return [
    { label: "Pengurus", value: period.uniqueMembers },
    ...(divisions.length ? [{ label: "Bidang Kerja", value: divisions.length }] : []),
    { label: "Awal Masa Bakti", value: period.startYear, isYear: true },
    ...extra,
  ];
}

function Directory({ period }: { period: ManagementPeriod }) {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("all");
  const [division, setDivision] = useState("all");

  const { members } = period;
  const filtered = members
    .filter((item) => matchesQuery(`${item.name} ${item.position} ${item.division}`, query))
    .filter((item) => role === "all" || item.position === role)
    .filter((item) => division === "all" || item.division === division);

  const roles = Array.from(new Set(members.map((item) => item.position)));
  const groups = groupByDivision(members);
  const chairman = members.find((item) => item.position === "Ketua");

  const reset = () => {
    setQuery("");
    setRole("all");
    setDivision("all");
  };

  const decree = [
    period.decreeIssuer ? `Ditetapkan oleh ${period.decreeIssuer}` : null,
    period.decreeDate ? `pada ${formatDate(period.decreeDate)}` : null,
  ].filter(Boolean).join(" ");

  return (
    <>
      <SectionShell tone="white">
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-ivory p-5 shadow-soft">
            <p className="section-label">
              <span className="h-px w-5 bg-teal" />
              Ketua Cabang
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy">{chairman?.name ?? "Belum diisi"}</h2>
            <p className="mt-2 text-sm text-slate-brand">
              Kepengurusan masa bakti {period.label} memperkuat tata kelola, pendidikan, dan kolaborasi layanan respirasi.
            </p>
            {period.decreeNumber ? (
              <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
                <p className="inline-flex items-center gap-1 text-sm font-semibold text-teal">
                  <FileCheck2 size={15} aria-hidden />
                  Surat Keputusan
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-dark [overflow-wrap:anywhere]">Nomor {period.decreeNumber}</p>
                {decree ? <p className="mt-1 text-sm text-slate-brand">{decree}.</p> : null}
                {period.decreeUrl ? (
                  <SmartLink href={period.decreeUrl} className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-navy px-3 py-2 text-xs font-semibold text-white">
                    <Download size={13} aria-hidden />
                    Unduh SK
                  </SmartLink>
                ) : null}
              </div>
            ) : null}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
            <p className="section-label">
              <span className="h-px w-5 bg-teal" />
              Struktur Organisasi
            </p>
            <ol className="mt-4 grid gap-3">
              {groups.map((group, index) => (
                <li key={group.division} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-dark">
                  {index + 1}. {group.division}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </SectionShell>

      <SectionShell tone="ivory">
        <div id="direktori" className="scroll-mt-28 space-y-4">
          <FilterBar
            query={query}
            onQueryChange={setQuery}
            queryPlaceholder="Cari nama pengurus, jabatan, bidang..."
            filters={[
              {
                key: "role",
                label: "Jabatan",
                value: role,
                onChange: setRole,
                options: [{ label: "Semua", value: "all" }, ...roles.map((item) => ({ label: item, value: item }))],
              },
              {
                key: "division",
                label: "Bidang",
                value: division,
                onChange: setDivision,
                options: [{ label: "Semua", value: "all" }, ...groups.map((group) => ({ label: group.division, value: group.division }))],
              },
            ]}
            onReset={reset}
          />

          <ResultMeta total={members.length} shown={filtered.length} label="jabatan" />

          {filtered.length === 0 ? (
            <EmptyState title="Data pengurus tidak ditemukan" description="Coba ubah kata kunci atau filter direktori." actionLabel="Reset Filter" onAction={reset} />
          ) : (
            <>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filtered.map((item) => (
                  <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:-translate-y-1 hover:shadow-card">
                    {item.photoUrl ? (
                      <img src={item.photoUrl} alt={`Foto ${item.name}`} loading="lazy" className="h-16 w-16 rounded-2xl object-cover" />
                    ) : (
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal/12 text-teal">
                        <UserCircle2 size={18} aria-hidden />
                      </div>
                    )}
                    <h3 className="mt-3 font-display text-xl font-bold text-navy">{item.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-slate-dark">{item.position}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-brand">{item.division}</span>
                      <span className="rounded-full border border-teal/35 bg-teal/12 px-3 py-1 text-xs text-teal">{period.label}</span>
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
                  {groupByDivision(filtered).map((group) => (
                    <div key={group.division} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <h3 className="mb-2 font-display text-lg font-bold text-navy">{group.division}</h3>
                      <ul className="space-y-1.5 text-sm text-slate-dark">
                        {group.members.map((entry) => (
                          <li key={entry.id}>
                            <span className="font-semibold">{entry.position}:</span> {entry.name}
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
    </>
  );
}

export default function PengurusPage() {
  const name = useSiteName();
  const query = useManagement();
  const period = query.data?.period;

  return (
    <PageShell title="Pengurus" description={`Susunan pengurus ${name}.`}>
      <PageHero
        config={{
          label: "Kepengurusan",
          title: `Struktur Pengurus ${name}`,
          description: period ? `Daftar resmi pengurus masa bakti ${period.label}.` : "Daftar resmi pengurus cabang.",
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Pengurus" }],
          stats: heroStats(period, query.data?.stats ?? []),
          cta: period ? { label: "Lihat Direktori", href: "#direktori" } : undefined,
        }}
      />

      <QueryView query={query}>
        {(data) =>
          data.period?.members.length ? (
            <Directory period={data.period} />
          ) : (
            <SectionShell tone="ivory">
              <EmptyState title="Susunan pengurus belum tersedia" description="Daftar pengurus akan tampil setelah diisi oleh sekretariat." />
            </SectionShell>
          )
        }
      </QueryView>

      <SectionShell tone="dark">
        <div className="grid gap-4 md:grid-cols-3">
          {roleNotes.map(([title, desc]) => (
            <div key={title} className="rounded-2xl border border-white/12 bg-white/8 p-4">
              <p className="inline-flex items-center gap-1 text-sm font-semibold text-white">
                <BadgeCheck size={14} className="text-teal-bright" aria-hidden />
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
