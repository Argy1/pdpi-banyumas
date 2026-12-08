import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { useSettings, useSiteName, useStats } from "@/hooks/use-api";

const subPages = [
  { title: "Sejarah", desc: "Perjalanan organisasi dari masa ke masa", href: "/tentang/sejarah" },
  { title: "Visi & Misi", desc: "Landasan dan arah gerak organisasi", href: "/tentang/visi-misi" },
  { title: "AD/ART", desc: "Anggaran Dasar dan Rumah Tangga", href: "/tentang/ad-art" },
  { title: "Mars PDPI", desc: "Lagu kebanggaan organisasi", href: "/mars-pdpi" },
  { title: "Pengurus", desc: "Susunan pengurus cabang", href: "/pengurus" },
  { title: "Program Kerja", desc: "Program menurut empat pilar", href: "/program" },
  { title: "Anggota Muda", desc: "Dokter yang sedang menempuh pendidikan paru", href: "/anggota-muda" },
];

export default function TentangPage() {
  const name = useSiteName();
  const settings = useSettings().data;
  const stats = useStats("profil").data;

  const address = [settings?.address, settings?.postalCode].filter(Boolean).join(" ");
  const founded = [
    "8 September 1973 (Pusat)",
    settings?.foundedYear ? `Cabang sejak ${settings.foundedYear}` : null,
  ].filter(Boolean).join(" · ");

  const rows: Array<{ label: string; value: string | null | undefined; href?: string }> = [
    { label: "Nama organisasi", value: "Perhimpunan Dokter Paru Indonesia (PDPI)" },
    { label: "Nama internasional", value: settings?.englishName ?? "Indonesian Society of Respirology" },
    { label: "Alamat", value: address },
    { label: "Wilayah cakupan", value: settings?.coverageArea },
    { label: "Telepon", value: settings?.phone },
    { label: "Email", value: settings?.email, href: settings?.email ? `mailto:${settings.email}` : undefined },
    { label: "Tanggal didirikan", value: founded },
  ];

  return (
    <PageShell title="Tentang Kami" description={`Profil ${name}.`}>
      <PageHero
        config={{
          title: `Profil ${name}`,
          description:
            "Perhimpunan Dokter Paru Indonesia berdedikasi untuk kesehatan respirasi bangsa sejak 1973, dan hadir di daerah sebagai simpul kolaborasi profesi, pendidikan, serta pengabdian.",
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Profil" }],
          stats,
          secondaryCta: { label: "Hubungi sekretariat", href: "/kontak" },
        }}
      />

      <div className="wadah grid gap-10 py-10 lg:py-14 xl:grid-cols-2">
        <section>
          <h2 className="text-[1.9rem]">Data resmi</h2>
          <dl className="mt-3 border-t border-garis">
            {rows.map(({ label, value, href }) =>
              value ? (
                <div key={label} className="border-b border-garis py-3">
                  <dt className="text-sm text-redup">{label}</dt>
                  <dd className="font-bold [overflow-wrap:anywhere]">
                    {href ? (
                      <a href={href} className="text-slamet underline underline-offset-4">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ) : null,
            )}
          </dl>
        </section>

        <section>
          <h2 className="text-[1.9rem]">Halaman organisasi</h2>
          <ul className="mt-3 border-t border-garis">
            {subPages.map((page) => (
              <li key={page.href} className="border-b border-garis">
                <SmartLink href={page.href} className="group flex items-center justify-between gap-4 py-3.5">
                  <span>
                    <span className="block font-judul text-xl font-bold group-hover:text-slamet group-hover:underline">{page.title}</span>
                    <span className="block text-sm text-redup">{page.desc}</span>
                  </span>
                  <ArrowRight size={20} className="shrink-0 text-slamet" aria-hidden />
                </SmartLink>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <SectionShell tone="slamet">
        <p className="font-judul text-4xl font-extrabold text-senja-muda sm:text-5xl">Saya Bangga, Saya PDPI</p>
        {settings?.tagline ? <p className="mt-3 text-langit">{settings.tagline}</p> : null}
        {address ? <p className="mt-6 max-w-[52ch]">Sekretariat: {address}</p> : null}
      </SectionShell>
    </PageShell>
  );
}
