import { ArrowRight, Clock3, Mail, MapPin, PhoneCall } from "lucide-react";

const contactPoints = [
  {
    icon: Mail,
    label: "Email Sekretariat",
    value: "pdpijatim@gmail.com",
    href: "mailto:pdpijatim@gmail.com",
  },
  {
    icon: PhoneCall,
    label: "Nomor Kontak",
    value: "085646750777",
    href: "tel:+6285646750777",
  },
  {
    icon: MapPin,
    label: "Alamat Sekretariat",
    value:
      "KSM Pulmonologi dan Kedokteran Respirasi - RSUD Dr. Moewardi lantai 2, Jl. Kol. Sutarto No. 132 Surakarta",
    href: "https://maps.google.com/?q=RSUD+Dr.+Moewardi+Surakarta",
  },
  {
    icon: Clock3,
    label: "Jam Layanan",
    value: "Senin - Jumat, 08.00 - 16.00 WIB",
    href: "/kontak#faq",
  },
];

export function ContactSection() {
  return (
    <section id="kontak" className="relative overflow-hidden bg-ivory-gradient py-24 scroll-mt-28">
      <div className="divider-gold absolute left-0 right-0 top-0" />
      <div className="contour pointer-events-none absolute inset-0 opacity-20" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-64 w-64 rounded-full bg-teal/10 blur-[90px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-[6fr_6fr]">
          <div className="rounded-[28px] border border-slate-200/80 bg-white/85 p-6 shadow-card backdrop-blur-sm sm:p-8">
            <span className="section-label">
              <span className="h-px w-5 bg-teal" />
              Kontak
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-navy sm:text-[2.05rem]">
              Terhubung Langsung dengan Sekretariat PDPI Surakarta
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-brand">
              Untuk kolaborasi kegiatan, verifikasi dokumen, maupun informasi organisasi, tim kami siap membantu
              Anda melalui kanal resmi berikut.
            </p>

            <div className="mt-6 space-y-3.5">
              {contactPoints.map((item) => {
                const Icon = item.icon;
                const isAddress = item.label === "Alamat Sekretariat";

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={isAddress ? "_blank" : undefined}
                    rel={isAddress ? "noreferrer" : undefined}
                    className="group flex items-start gap-3 rounded-2xl border border-slate-200 bg-gradient-to-r from-white to-slate-50 px-4 py-3.5 transition-all hover:-translate-y-0.5 hover:border-teal/35 hover:shadow-soft"
                  >
                    <div className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-teal">
                      <Icon size={16} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-light">{item.label}</p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-dark">{item.value}</p>
                    </div>
                    <ArrowRight size={16} className="ml-auto mt-1 shrink-0 text-teal/70 transition-transform group-hover:translate-x-1" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[28px] border border-white/15 bg-dark-gradient p-6 shadow-elevated sm:p-8">
            <div className="dot-grid-dark pointer-events-none absolute inset-0 opacity-45" />
            <div className="pointer-events-none absolute -left-12 -top-8 h-44 w-44 rounded-full bg-gold/20 blur-[80px]" />
            <div className="pointer-events-none absolute -bottom-10 right-0 h-52 w-52 rounded-full bg-teal/18 blur-[85px]" />

            <div className="relative">
              <p className="section-label-light">
                <span className="h-px w-5 bg-teal-bright" />
                Kolaborasi
              </p>
              <h3 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-[2.1rem]">
                Kami terbuka untuk sinergi ilmiah, edukasi, dan advokasi kesehatan paru.
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-white/75">
                Kirimkan kebutuhan kerja sama Anda, termasuk seminar, workshop, kegiatan masyarakat, serta inisiatif
                peningkatan layanan respirasi di Surakarta.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/12 bg-white/8 px-4 py-4 backdrop-blur-sm">
                  <p className="text-xs uppercase tracking-[0.12em] text-white/65">Respons Administratif</p>
                  <p className="mt-1 font-display text-2xl font-semibold text-white">&lt; 2 Hari Kerja</p>
                </div>
                <div className="rounded-2xl border border-white/12 bg-white/8 px-4 py-4 backdrop-blur-sm">
                  <p className="text-xs uppercase tracking-[0.12em] text-white/65">Kanal Komunikasi</p>
                  <p className="mt-1 font-display text-2xl font-semibold text-white">Email & Telepon</p>
                </div>
              </div>

              <a
                href="mailto:pdpijatim@gmail.com?subject=Kolaborasi%20PDPI%20Jawa%20Timur"
                className="sheen-hover mt-7 inline-flex items-center gap-2 rounded-xl bg-teal-gradient px-5 py-3 text-sm font-semibold text-navy shadow-teal transition-opacity hover:opacity-90"
              >
                Kirim Permohonan Kolaborasi
                <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
