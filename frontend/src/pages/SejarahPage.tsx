import { Building2, Calendar, MapPin, Map as MapIcon } from "lucide-react";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { RevealOnScroll } from "@/components/pdpi/RevealOnScroll";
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
    { icon: Calendar, label: "Tanggal Berdiri", value: "8 September 1973", tone: "bg-teal/12 text-teal" },
    { icon: MapPin, label: "Kedudukan Pusat", value: "Jakarta, Indonesia", tone: "bg-gold/16 text-gold" },
    { icon: Building2, label: "Cabang", value: settings?.foundedYear ? `${name}, sejak ${settings.foundedYear}` : name, tone: "bg-teal/12 text-teal" },
    { icon: MapIcon, label: "Wilayah Cakupan", value: settings?.coverageArea, tone: "bg-terra/16 text-terra" },
  ];

  return (
    <PageShell title="Sejarah" description={`Perjalanan organisasi ${name}.`}>
      <PageHero
        config={{
          label: "Sejarah Organisasi",
          title: "Sejarah PDPI",
          description: `Perjalanan mengabdi untuk kesehatan paru Indonesia sejak 1973, hingga hadirnya ${name}.`,
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Organisasi" }, { label: "Sejarah" }],
        }}
      />

      <SectionShell tone="white">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <RevealOnScroll>
            <p className="section-label"><span className="h-px w-5 bg-teal" />Sejarah Organisasi</p>
            <h2 className="mt-3 font-display text-4xl font-bold text-navy">
              Perjalanan <span className="text-teal">PDPI</span>
            </h2>
            <div className="mt-6 space-y-4">
              {nationalHistory.map((paragraph) => (
                <p key={paragraph} className="text-sm leading-relaxed text-slate-brand sm:text-base">
                  {paragraph}
                </p>
              ))}
            </div>

            {branchHistory.length ? (
              <>
                <h2 className="mt-10 font-display text-3xl font-bold text-navy">Sejarah {name}</h2>
                <div className="mt-4 space-y-4">
                  {branchHistory.map((paragraph, index) => (
                    <p key={index} className="text-sm leading-relaxed text-slate-brand sm:text-base">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </>
            ) : null}
          </RevealOnScroll>

          <RevealOnScroll className="rounded-3xl border border-slate-200 bg-ivory p-7 shadow-soft" delayMs={120}>
            <h3 className="font-display text-2xl font-bold text-navy">Fakta Singkat</h3>
            <div className="mt-6 space-y-5">
              {facts.map(({ icon: Icon, label, value, tone }) =>
                value ? (
                  <div key={label} className="flex items-start gap-4">
                    <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl ${tone}`}>
                      <Icon size={20} aria-hidden />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-brand">{label}</p>
                      <p className="mt-0.5 font-semibold text-navy">{value}</p>
                    </div>
                  </div>
                ) : null,
              )}
            </div>
          </RevealOnScroll>
        </div>
      </SectionShell>

      {milestones.length ? (
        <SectionShell tone="ivory">
          <div className="text-center">
            <p className="section-label justify-center"><span className="h-px w-5 bg-teal" />Tonggak Sejarah</p>
            <h2 className="mt-3 font-display text-4xl font-bold text-navy">Peristiwa Penting</h2>
          </div>

          <ol className="mx-auto mt-12 max-w-4xl">
            {milestones.map((item, i) => (
              <li key={item.id} className="border-b border-slate-200 last:border-0">
                <RevealOnScroll delayMs={Math.min(i, 8) * 60}>
                  <div className="flex flex-col gap-3 py-5 sm:flex-row sm:items-start sm:gap-6">
                    <div className="w-[7.5rem] flex-shrink-0">
                      <span className="font-display text-3xl font-bold text-teal">{item.year}</span>
                    </div>
                    <div className="hidden h-3 w-3 flex-shrink-0 rounded-full bg-gold ring-4 ring-gold/22 sm:mt-2.5 sm:block" />
                    <p className="flex-1 text-sm leading-relaxed text-navy sm:text-base">{item.description}</p>
                  </div>
                </RevealOnScroll>
              </li>
            ))}
          </ol>
        </SectionShell>
      ) : null}
    </PageShell>
  );
}
