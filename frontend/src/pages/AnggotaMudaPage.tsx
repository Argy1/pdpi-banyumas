import { Sampul } from "@/components/pdpi/Motif";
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
          title: "Anggota muda",
          description: "Ruang apresiasi untuk dokter muda yang sedang menempuh pendidikan pulmonologi dan kedokteran respirasi.",
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Profil", href: "/tentang" }, { label: "Anggota Muda" }],
          stats: count ? [{ label: "Profil Ditampilkan", value: count }] : undefined,
          secondaryCta: { label: "Hubungi sekretariat", href: "/kontak" },
        }}
      />

      <SectionShell className="[&>div]:!pt-0">
        <QueryView query={query}>
          {(members) =>
            members.length ? (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {members.map((item, index) => (
                  <article key={item.id} className="overflow-hidden rounded-3xl border-2 border-garis bg-white">
                    <Sampul src={item.photoUrl} alt={`Foto ${item.name}`} urutan={index} className="aspect-[4/3] w-full" />
                    <div className="space-y-1 p-5">
                      <h2 className="text-xl">{item.name}</h2>
                      {item.undergraduateSchool ? <p className="text-redup">{item.undergraduateSchool}</p> : null}
                      {item.ppdsStartedOn ? <p className="font-bold">Masuk PPDS: {formatMonthYear(item.ppdsStartedOn)}</p> : null}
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
