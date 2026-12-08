import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { useMilestones, useSettings, useSiteName } from "@/hooks/use-api";
import { paragraphs } from "@/lib/format";

const nationalHistory = [
  "Perhimpunan Dokter Paru Indonesia (PDPI), dalam bahasa Inggris The Indonesian Society of Respirology (ISR), adalah wadah tunggal perhimpunan semua dokter spesialis penyakit paru dan pernapasan di Indonesia, di bawah naungan Ikatan Dokter Indonesia.",
  "PDPI didirikan pada tanggal 8 September 1973 dengan nama Ikatan Dokter Paru Indonesia. Sekretariat PDPI berkedudukan di Jakarta.",
  "Tujuan didirikannya PDPI adalah membantu upaya bangsa Indonesia untuk mencapai taraf yang setinggi-tingginya di bidang kesehatan paru dan pernapasan melalui peningkatan mutu pengetahuan dan keterampilan, meningkatkan kesejahteraan, serta memupuk keakraban anggota.",
  "Untuk mencapai tujuan tersebut PDPI melakukan berbagai usaha seperti menyelenggarakan kegiatan pendidikan, pelatihan, penelitian, dan kegiatan ilmiah secara berkala.",
];

export default function SejarahPage() {
  const name = useSiteName();
  const settings = useSettings().data;
  const milestones = useMilestones().data ?? [];
  const branchHistory = paragraphs(settings?.history);

  const facts = [
    { label: "Tanggal berdiri", value: "8 September 1973" },
    { label: "Kedudukan pusat", value: "Jakarta, Indonesia" },
    { label: "Cabang", value: settings?.foundedYear ? `${name}, sejak ${settings.foundedYear}` : name },
    { label: "Wilayah cakupan", value: settings?.coverageArea },
  ];

  return (
    <PageShell title="Sejarah" description={`Perjalanan organisasi ${name}.`}>
      <PageHero
        config={{
          title: "Sejarah PDPI",
          description: `Perjalanan mengabdi untuk kesehatan paru Indonesia sejak 1973, hingga hadirnya ${name}.`,
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Profil", href: "/tentang" }, { label: "Sejarah" }],
        }}
      />

      <div className="wadah grid gap-9 py-10 lg:py-14 xl:grid-cols-[1.5fr_1fr] xl:items-start">
        <div className="max-w-[68ch] space-y-4">
          {nationalHistory.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          {branchHistory.length ? (
            <>
              <h2 className="pt-6 text-[1.9rem]">Sejarah {name}</h2>
              {branchHistory.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </>
          ) : null}
        </div>

        <aside className="rounded-3xl bg-kabut p-6">
          <h2 className="text-2xl">Fakta singkat</h2>
          <dl className="mt-3 space-y-3">
            {facts.map(({ label, value }) =>
              value ? (
                <div key={label}>
                  <dt className="text-sm text-redup">{label}</dt>
                  <dd className="font-bold">{value}</dd>
                </div>
              ) : null,
            )}
          </dl>
        </aside>
      </div>

      {milestones.length ? (
        <SectionShell tone="slamet">
          <h2 className="text-[2rem]">Peristiwa penting</h2>
          <ol className="mt-5">
            {milestones.map((item) => (
              <li key={item.id} className="grid gap-1 border-t border-white/24 py-4 sm:grid-cols-[7rem_1fr] sm:gap-6">
                <span className="font-judul text-3xl font-extrabold tabular-nums text-senja-muda">{item.year}</span>
                <p className="max-w-[68ch] self-center">{item.description}</p>
              </li>
            ))}
          </ol>
        </SectionShell>
      ) : null}
    </PageShell>
  );
}
