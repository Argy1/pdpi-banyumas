import { GraduationCap, UserCircle2 } from "lucide-react";
import { PageHero } from "@/components/pdpi/PageHero";
import { PageShell } from "@/components/pdpi/PageShell";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { EmptyState } from "@/components/pdpi/EmptyState";
import { QueryView } from "@/components/pdpi/DataState";
import { useSiteName, useYoungMembers } from "@/hooks/use-api";
import { formatMonthYear } from "@/lib/format";

export default function AnggotaMudaPage() {
  const name = useSiteName();
  const query = useYoungMembers();
  const count = query.data?.length ?? 0;

  return (
    <PageShell title="Anggota Muda" description={`Anggota muda ${name}.`}>
      <PageHero
        config={{
          label: "Anggota Muda",
          title: `Profil Anggota Muda ${name}`,
          description: "Ruang apresiasi untuk dokter muda yang sedang menempuh pendidikan pulmonologi dan kedokteran respirasi.",
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Anggota Muda" }],
          stats: count ? [{ label: "Profil Ditampilkan", value: count }] : undefined,
          secondaryCta: { label: "Hubungi Sekretariat", href: "/kontak" },
        }}
      />

      <SectionShell tone="ivory">
        <QueryView query={query}>
          {(members) =>
            members.length ? (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {members.map((item) => (
                  <article
                    key={item.id}
                    className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft transition-all hover:-translate-y-1 hover:shadow-card"
                  >
                    <div className="relative h-56 overflow-hidden bg-dark-gradient">
                      {item.photoUrl ? (
                        <img
                          src={item.photoUrl}
                          alt={`Foto ${item.name}`}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-white/52">
                          <UserCircle2 size={72} strokeWidth={1.2} aria-hidden />
                        </div>
                      )}
                    </div>

                    <div className="space-y-3 p-5">
                      <h2 className="font-display text-2xl font-bold text-navy">{item.name}</h2>
                      {item.undergraduateSchool ? (
                        <p className="flex items-center gap-2 text-sm text-slate-brand">
                          <GraduationCap size={15} className="shrink-0 text-teal" aria-hidden />
                          {item.undergraduateSchool}
                        </p>
                      ) : null}
                      {item.ppdsStartedOn ? (
                        <p className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-dark">
                          Masuk PPDS: {formatMonthYear(item.ppdsStartedOn)}
                        </p>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <EmptyState title="Belum ada profil anggota muda" description="Profil akan tampil setelah yang bersangkutan setuju untuk ditampilkan." />
            )
          }
        </QueryView>
      </SectionShell>
    </PageShell>
  );
}
