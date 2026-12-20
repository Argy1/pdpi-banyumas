import { Download } from "lucide-react";
import { useState } from "react";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { FilterBar } from "@/components/pdpi/FilterBar";
import { ResultMeta } from "@/components/pdpi/ResultMeta";
import { EmptyState } from "@/components/pdpi/EmptyState";
import { QueryView } from "@/components/pdpi/DataState";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { AnggotaCabang } from "@/components/pdpi/AnggotaCabang";
import { Potret } from "@/components/pdpi/Gambar";
import { useManagement, useSiteName } from "@/hooks/use-api";
import type { ManagementPeriod, Stat } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { groupByDivision, matchesQuery } from "@/lib/pdpi-data-utils";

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

function Keputusan({ period }: { period: ManagementPeriod }) {
  if (!period.decreeNumber) return null;

  const rincian = [
    period.decreeIssuer ? `Ditetapkan oleh ${period.decreeIssuer}` : null,
    period.decreeDate ? `pada ${formatDate(period.decreeDate)}` : null,
  ].filter(Boolean).join(" ");

  return (
    <div className="wadah pt-10 lg:pt-14">
      <div className="flex flex-col gap-4 rounded-3xl bg-kabut p-6 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <h2 className="text-xl">Surat Keputusan</h2>
          <p className="mt-1 font-bold [overflow-wrap:anywhere]">Nomor {period.decreeNumber}</p>
          {rincian ? <p className="text-redup">{rincian}.</p> : null}
        </div>
        {period.decreeUrl ? (
          <SmartLink href={period.decreeUrl} className="tombol tombol-malam shrink-0 self-start md:self-center">
            <Download size={17} aria-hidden />
            Unduh SK
          </SmartLink>
        ) : null}
      </div>
    </div>
  );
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

  const reset = () => {
    setQuery("");
    setRole("all");
    setDivision("all");
  };

  return (
    <>
      <Keputusan period={period} />

      <div id="direktori" className="wadah space-y-4 py-8">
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
        ) : null}
      </div>

      {/* Bidang pertama (pengurus inti) diberi bidang biru; sisanya berurutan sesuai SK. */}
      {groupByDivision(filtered).map((group) => {
        const inti = group.division === groups[0].division;
        return (
          <SectionShell key={group.division} tone={inti ? "slamet" : "putih"} className={inti ? "" : "[&>div]:!py-6"}>
            <h2 className="text-[1.75rem]">{group.division}</h2>
            <ul className="mt-4 grid gap-3.5 md:grid-cols-2 xl:grid-cols-3">
              {group.members.map((entry) => (
                <li key={entry.id} className="flex items-center gap-4 rounded-2xl border border-garis bg-white p-4 text-malam">
                  <Potret nama={entry.name} src={entry.photoUrl} className="h-16 w-16" />
                  <span className="min-w-0">
                    <span className="block font-bold leading-snug">{entry.name}</span>
                    <span className="block text-sm text-redup">{entry.position}</span>
                  </span>
                </li>
              ))}
            </ul>
          </SectionShell>
        );
      })}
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
          title: period ? `Pengurus ${period.label}` : "Pengurus cabang",
          description: `Susunan pengurus ${name}.`,
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Profil", href: "/tentang" }, { label: "Pengurus" }],
          stats: heroStats(period, query.data?.stats ?? []),
        }}
      />

      <QueryView query={query}>
        {(data) =>
          data.period?.members.length ? (
            <Directory period={data.period} />
          ) : (
            <div className="wadah py-12">
              <EmptyState title="Susunan pengurus belum tersedia" description="Daftar pengurus akan tampil setelah diisi oleh sekretariat." />
            </div>
          )
        }
      </QueryView>

      <AnggotaCabang />
    </PageShell>
  );
}
