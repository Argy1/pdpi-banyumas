import { ArrowRight, Calendar, FileText, Image, Newspaper, Phone, Users } from "lucide-react";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { useSettings, useSiteName } from "@/hooks/use-api";

const quickLinks = [
  {
    icon: Users,
    title: "Keanggotaan",
    desc: "Pendaftaran anggota baru, pembaruan data, dan kredensial profesi.",
    href: "",
    tone: "text-teal",
    bg: "bg-teal/10",
    border: "hover:border-teal/38",
  },
  {
    icon: Calendar,
    title: "Event",
    desc: "Kalender simposium, workshop, webinar, dan kegiatan ilmiah cabang.",
    href: "/event",
    tone: "text-gold",
    bg: "bg-gold/10",
    border: "hover:border-gold/38",
  },
  {
    icon: Newspaper,
    title: "Berita",
    desc: "Informasi organisasi, capaian program, dan publikasi terkurasi.",
    href: "/berita",
    tone: "text-terra",
    bg: "bg-terra/10",
    border: "hover:border-terra/38",
  },
  {
    icon: FileText,
    title: "Dokumen",
    desc: "Akses pedoman klinis, arsip kebijakan, dan dokumen administratif.",
    href: "/dokumen",
    tone: "text-teal",
    bg: "bg-teal/10",
    border: "hover:border-teal/38",
  },
  {
    icon: Image,
    title: "Galeri",
    desc: "Dokumentasi visual aktivitas ilmiah dan pengabdian masyarakat.",
    href: "/galeri",
    tone: "text-gold",
    bg: "bg-gold/10",
    border: "hover:border-gold/38",
  },
  {
    icon: Phone,
    title: "Kontak",
    desc: "Hubungi sekretariat dan tim pengurus untuk kebutuhan kolaborasi.",
    href: "/kontak",
    tone: "text-terra",
    bg: "bg-terra/10",
    border: "hover:border-terra/38",
  },
];

export function QuickAccessSection() {
  const name = useSiteName();
  const membershipUrl = useSettings().data?.membershipUrl ?? "";
  // Kartu keanggotaan hanya tampil bila tautannya sudah diisi di panel admin.
  const items = quickLinks
    .map((item) => (item.title === "Keanggotaan" ? { ...item, href: membershipUrl } : item))
    .filter((item) => item.href);

  return (
    <section id="keanggotaan" className="relative overflow-hidden bg-white py-24 lg:pt-36">
      <div className="divider-teal absolute left-0 right-0 top-0" />
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute -left-10 top-8 h-[220px] w-[220px] rounded-full bg-gold/9 blur-[80px]" />
      <div className="pointer-events-none absolute right-0 top-12 h-[280px] w-[280px] rounded-full bg-teal/10 blur-[90px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="section-label">
              <span className="h-px w-5 bg-teal" />
              Akses Cepat
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-[2.1rem]">Layanan utama organisasi</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-brand">
            Pintu masuk utama untuk mengakses aktivitas dan informasi resmi {name}.
          </p>
        </div>

        <div className={`grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3 ${items.length === 6 ? "xl:grid-cols-6" : "xl:grid-cols-5"}`}>
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <SmartLink
                key={item.title}
                href={item.href}
                className={`group card-hover sheen-hover relative rounded-2xl border border-border bg-ivory px-4 pb-5 pt-4 shadow-soft transition-all ${item.border}`}
              >
                <div className="absolute left-4 right-4 top-0 h-px bg-gradient-to-r from-transparent via-navy/12 to-transparent" />
                <div className="mb-4 flex items-center justify-between">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.bg} ${item.tone}`}>
                    <Icon size={20} />
                  </div>
                  <span className="text-[10px] font-mono tracking-wide text-slate-light/65">0{index + 1}</span>
                </div>
                <h3 className="text-sm font-bold text-navy">{item.title}</h3>
                <p className="mt-1.5 text-[12px] leading-relaxed text-slate-brand">{item.desc}</p>
                <span className={`mt-3 inline-flex items-center gap-1 text-[11px] font-semibold ${item.tone}`}>
                  Buka
                  <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </SmartLink>
            );
          })}
        </div>
      </div>
    </section>
  );
}
