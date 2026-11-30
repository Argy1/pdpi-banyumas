import { ArrowRight, Building2, Calendar, Clock, Eye, Mail, MapPin, Music, Phone, ScrollText, UserCheck, type LucideIcon } from "lucide-react";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { RevealOnScroll } from "@/components/pdpi/RevealOnScroll";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { useSettings, useSiteName, useStats } from "@/hooks/use-api";

const subPages = [
  { title: "Sejarah", desc: "Perjalanan organisasi dari masa ke masa", href: "/tentang/sejarah", icon: Clock, tone: "bg-teal/12 text-teal" },
  { title: "Visi & Misi", desc: "Landasan dan arah gerak organisasi", href: "/tentang/visi-misi", icon: Eye, tone: "bg-gold/16 text-gold" },
  { title: "AD/ART", desc: "Anggaran Dasar dan Rumah Tangga", href: "/tentang/ad-art", icon: ScrollText, tone: "bg-teal/12 text-teal" },
  { title: "Mars PDPI", desc: "Lagu kebanggaan organisasi", href: "/mars-pdpi", icon: Music, tone: "bg-terra/16 text-terra" },
  { title: "Pengurus", desc: "Susunan pengurus cabang", href: "/pengurus", icon: UserCheck, tone: "bg-navy/12 text-navy" },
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

  const rows: Array<{ icon: LucideIcon; label: string; value: string | null | undefined; href?: string }> = [
    { icon: MapPin, label: "Alamat", value: address },
    { icon: Building2, label: "Wilayah Cakupan", value: settings?.coverageArea },
    { icon: Phone, label: "Telepon", value: settings?.phone },
    { icon: Mail, label: "Email", value: settings?.email, href: settings?.email ? `mailto:${settings.email}` : undefined },
    { icon: Calendar, label: "Tanggal Didirikan", value: founded },
  ];

  return (
    <PageShell title="Tentang Kami" description={`Profil ${name}.`}>
      <PageHero
        config={{
          label: "Profil PDPI",
          title: `Profil ${name}`,
          description:
            "Perhimpunan Dokter Paru Indonesia berdedikasi untuk kesehatan respirasi bangsa sejak 1973, dan hadir di daerah sebagai simpul kolaborasi profesi, pendidikan, serta pengabdian.",
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Organisasi" }, { label: "Profil PDPI" }],
          stats,
          cta: { label: "Pelajari Sejarah", href: "/tentang/sejarah" },
          secondaryCta: { label: "Hubungi Sekretariat", href: "/kontak" },
        }}
        tickerItems={["Saya Bangga, Saya PDPI", ...(settings?.tagline ? [settings.tagline] : [])]}
      />

      <SectionShell tone="white">
        <div className="grid gap-8 lg:grid-cols-2">
          <RevealOnScroll className="overflow-hidden rounded-3xl border border-slate-200 bg-ivory shadow-soft">
            <div className="bg-dark-gradient p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/12 text-white">
                  <Building2 size={26} aria-hidden />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold text-white">Profil Organisasi</h2>
                  <p className="text-xs text-white/72">Data resmi {name}</p>
                </div>
              </div>
            </div>
            <div className="space-y-4 p-6">
              <div className="border-b border-slate-200 pb-3">
                <p className="text-xs uppercase tracking-wider text-slate-brand">Nama Organisasi</p>
                <p className="mt-1 font-semibold text-navy">Perhimpunan Dokter Paru Indonesia (PDPI)</p>
                <p className="text-sm font-medium text-teal">{name}</p>
                <p className="mt-1 text-xs italic text-slate-brand">{settings?.englishName ?? "Indonesian Society of Respirology"}</p>
              </div>
              {rows.map(({ icon: Icon, label, value, href }) =>
                value ? (
                  <div key={label} className="flex items-start gap-3 border-b border-slate-200 pb-3 last:border-0 last:pb-0">
                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-teal/12 text-teal">
                      <Icon size={16} aria-hidden />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-wider text-slate-brand">{label}</p>
                      {href ? (
                        <a href={href} className="text-sm font-medium text-teal [overflow-wrap:anywhere] hover:underline">
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm text-navy">{value}</p>
                      )}
                    </div>
                  </div>
                ) : null,
              )}
            </div>
          </RevealOnScroll>

          <div>
            <p className="section-label"><span className="h-px w-5 bg-teal" />Jelajahi Lebih Lanjut</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-navy">Halaman Organisasi</h2>
            <p className="mt-2 text-sm text-slate-brand">Telusuri seluruh aspek organisasi {name}.</p>
            <div className="mt-6 space-y-3">
              {subPages.map((page, i) => {
                const Icon = page.icon;
                return (
                  <RevealOnScroll key={page.href} delayMs={i * 60}>
                    <SmartLink
                      href={page.href}
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-teal/38 hover:shadow-card"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${page.tone}`}>
                          <Icon size={22} aria-hidden />
                        </div>
                        <div>
                          <p className="font-display text-lg font-semibold text-navy group-hover:text-teal">{page.title}</p>
                          <p className="text-sm text-slate-brand">{page.desc}</p>
                        </div>
                      </div>
                      <ArrowRight size={18} className="shrink-0 text-slate-light transition-all group-hover:translate-x-1 group-hover:text-teal" aria-hidden />
                    </SmartLink>
                  </RevealOnScroll>
                );
              })}
            </div>
          </div>
        </div>
      </SectionShell>

      <SectionShell tone="dark">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-white/66">Sekretariat Cabang</p>
          <h2 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">Rumah {name}</h2>
          {address ? <p className="mx-auto mt-4 max-w-2xl text-sm text-white/72 sm:text-base">{address}</p> : null}
          <p className="mt-8 font-display text-xl italic text-gold-light">"Saya Bangga, Saya PDPI"</p>
          {settings?.tagline ? <p className="mt-2 text-xs uppercase tracking-[0.3em] text-white/52">{settings.tagline}</p> : null}
        </div>
      </SectionShell>
    </PageShell>
  );
}
