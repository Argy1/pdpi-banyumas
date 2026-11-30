import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { QueryView } from "@/components/pdpi/DataState";
import { useSettings, useSiteName } from "@/hooks/use-api";

const nilaiData = [
  { title: "Professional", description: "Bekerja dengan standar tertinggi dalam pelayanan dan pengembangan ilmu kedokteran paru." },
  { title: "Dignity", description: "Menjunjung tinggi kehormatan profesi dokter spesialis paru Indonesia." },
  { title: "Proactive", description: "Aktif dalam inisiatif dan inovasi untuk kemajuan kesehatan paru nasional." },
  { title: "Integrity", description: "Jujur dan konsisten dalam setiap tindakan demi kepentingan pasien dan masyarakat." },
];

export default function VisiMisiPage() {
  const name = useSiteName();
  const query = useSettings();

  return (
    <PageShell title="Visi dan Misi" description={`Visi dan misi ${name}.`}>
      <PageHero
        config={{
          title: "Visi dan misi",
          description: `Landasan dan arah gerak organisasi dalam mencapai tujuan, diterapkan oleh ${name}.`,
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Profil", href: "/tentang" }, { label: "Visi & Misi" }],
        }}
      />

      <QueryView query={query}>
        {(settings) => (
          <>
            {settings.vision ? (
              <SectionShell tone="wedelan">
                <h2 className="text-2xl text-kunyit">Visi</h2>
                <p className="mt-4 max-w-[26em] font-judul text-[1.75rem] font-semibold leading-snug sm:text-4xl">{settings.vision}</p>
              </SectionShell>
            ) : null}

            {settings.mission.length ? (
              <SectionShell>
                <h2 className="text-[2rem]">Misi</h2>
                <ol className="mt-3 border-t-2 border-garis">
                  {settings.mission.map((text, i) => (
                    <li key={`${i}-${text}`} className="flex gap-5 border-b-2 border-garis py-4">
                      <span className="w-8 font-judul text-3xl font-extrabold leading-none tabular-nums text-soga">{i + 1}</span>
                      <p className="max-w-[68ch]">{text}</p>
                    </li>
                  ))}
                </ol>
              </SectionShell>
            ) : null}
          </>
        )}
      </QueryView>

      <SectionShell tone="abu">
        <h2 className="text-[2rem]">Nilai-nilai PDPI</h2>
        <dl className="mt-5 grid gap-x-10 gap-y-6 md:grid-cols-2">
          {nilaiData.map((item) => (
            <div key={item.title}>
              <dt className="font-judul text-2xl font-extrabold text-wedelan">{item.title}</dt>
              <dd className="mt-1 max-w-[48ch]">{item.description}</dd>
            </div>
          ))}
        </dl>
      </SectionShell>

      <SectionShell tone="soga">
        <p className="font-judul text-4xl font-extrabold text-kunyit sm:text-5xl">Saya Bangga, Saya PDPI</p>
      </SectionShell>
    </PageShell>
  );
}
