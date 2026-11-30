import { ArrowRight, Building2, Calendar, Clock, Eye, Globe, Mail, MapPin, Music, Phone, ScrollText, UserCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { RevealOnScroll } from "@/components/pdpi/RevealOnScroll";

const profilData = {
  nama: "Perhimpunan Dokter Paru Indonesia (PDPI)",
  cabang: "Cabang Surakarta",
  namaInggris: "Indonesian Society of Respirology (ISR) – Surakarta Branch",
  alamat: "Sekretariat PDPI Cabang Surakarta, RSUD Dr. Moewardi, Jl. Kol. Sutarto No.132, Surakarta",
  kodePos: "57126",
  telepon: "(0271) 634 634",
  email: "pdpi.surakarta@gmail.com",
  website: "Segera tersedia",
  tanggalBerdiri: "8 September 1973 (Pusat) · Cabang Surakarta sejak 2001",
};

const subPages = [
  { title: "Sejarah", desc: "Perjalanan PDPI sejak 1973 hingga sekarang", href: "/tentang/sejarah", icon: Clock, tone: "bg-teal/10 text-teal" },
  { title: "Visi & Misi", desc: "Landasan dan arah gerak organisasi", href: "/tentang/visi-misi", icon: Eye, tone: "bg-gold/15 text-gold" },
  { title: "AD/ART", desc: "Anggaran Dasar dan Rumah Tangga", href: "/tentang/ad-art", icon: ScrollText, tone: "bg-teal/10 text-teal" },
  { title: "Mars PDPI", desc: "Lagu kebanggaan organisasi", href: "/mars-pdpi", icon: Music, tone: "bg-terra/15 text-terra" },
  { title: "Pengurus", desc: "Susunan pengurus periode 2025-2027", href: "/pengurus", icon: UserCheck, tone: "bg-navy/10 text-navy" },
];

export default function TentangPage() {
  return (
    <PageShell>
      <PageHero
        config={{
          label: "Profil PDPI",
          title: "Profil PDPI Cabang Surakarta",
          description:
            "Perhimpunan Dokter Paru Indonesia – berdedikasi untuk kesehatan respirasi bangsa sejak 1973, hadir di Surakarta sebagai simpul kolaborasi profesi, pendidikan, dan pengabdian.",
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Organisasi" }, { label: "Profil PDPI" }],
          stats: [
            { label: "Anggota Aktif", value: 1796 },
            { label: "Cabang Provinsi", value: 30 },
            { label: "Tahun Berdiri", value: 52 },
            { label: "Sejak Cabang", value: 2001 },
          ],
          cta: { label: "Pelajari Sejarah", href: "/tentang/sejarah" },
          secondaryCta: { label: "Hubungi Sekretariat", href: "/kontak" },
        }}
        tickerItems={[
          "Saya Bangga, Saya PDPI",
          "Professional • Dignity • Proactive • Integrity",
          "Berdedikasi untuk kesehatan paru masyarakat Surakarta",
        ]}
      />

      <SectionShell tone="white">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Profile Card */}
          <RevealOnScroll className="overflow-hidden rounded-3xl border border-slate-200 bg-ivory shadow-soft">
            <div className="bg-dark-gradient p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white">
                  <Building2 size={26} />
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-white">Profil Organisasi</p>
                  <p className="text-xs text-white/70">Data Resmi PDPI Cabang Surakarta</p>
                </div>
              </div>
            </div>
            <div className="space-y-4 p-6">
              <div className="border-b border-slate-200 pb-3">
                <p className="text-xs uppercase tracking-wider text-slate-brand">Nama Organisasi</p>
                <p className="mt-1 font-semibold text-navy">{profilData.nama}</p>
                <p className="text-sm font-medium text-teal">{profilData.cabang}</p>
                <p className="mt-1 text-xs italic text-slate-brand">{profilData.namaInggris}</p>
              </div>
              {[
                { icon: MapPin, label: "Alamat", value: profilData.alamat },
                { icon: Phone, label: "Telepon", value: profilData.telepon },
                { icon: Mail, label: "Email", value: profilData.email, isLink: true },
                { icon: Globe, label: "Website", value: profilData.website },
                { icon: Calendar, label: "Tanggal Didirikan", value: profilData.tanggalBerdiri },
              ].map(({ icon: Icon, label, value, isLink }) => (
                <div key={label} className="flex items-start gap-3 border-b border-slate-200 pb-3 last:border-0 last:pb-0">
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-teal/10 text-teal">
                    <Icon size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wider text-slate-brand">{label}</p>
                    {isLink ? (
                      <a href={`mailto:${value}`} className="text-sm font-medium text-teal hover:underline">
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm text-navy">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </RevealOnScroll>

          {/* Sub-pages */}
          <div>
            <p className="section-label"><span className="h-px w-5 bg-teal" />Jelajahi Lebih Lanjut</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-navy">Halaman Organisasi</h2>
            <p className="mt-2 text-sm text-slate-brand">Telusuri seluruh aspek organisasi PDPI Cabang Surakarta secara mendalam.</p>
            <div className="mt-6 space-y-3">
              {subPages.map((page, i) => {
                const Icon = page.icon;
                return (
                  <RevealOnScroll key={page.href} delayMs={i * 60}>
                    <Link
                      to={page.href}
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-teal/40 hover:shadow-card"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${page.tone}`}>
                          <Icon size={22} />
                        </div>
                        <div>
                          <p className="font-display text-lg font-semibold text-navy group-hover:text-teal">{page.title}</p>
                          <p className="text-sm text-slate-brand">{page.desc}</p>
                        </div>
                      </div>
                      <ArrowRight size={18} className="text-slate-light transition-all group-hover:translate-x-1 group-hover:text-teal" />
                    </Link>
                  </RevealOnScroll>
                );
              })}
            </div>
          </div>
        </div>
      </SectionShell>

      <SectionShell tone="dark">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-white/60">Sekretariat Cabang</p>
          <h2 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">Rumah PDPI Surakarta</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-white/75 sm:text-base">{profilData.alamat}</p>
          <p className="mt-8 font-display text-xl italic text-gold-light">"Saya Bangga, Saya PDPI"</p>
          <p className="mt-2 text-xs uppercase tracking-[0.3em] text-white/50">Professional • Dignity • Proactive • Integrity</p>
        </div>
      </SectionShell>
    </PageShell>
  );
}
