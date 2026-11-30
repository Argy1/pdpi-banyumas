import { ArrowRight } from "lucide-react";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { useSettings, useSiteName } from "@/hooks/use-api";
import { contactChannels } from "@/lib/contact";

const rowClass = "group flex items-start gap-3 rounded-2xl border border-slate-200 bg-gradient-to-r from-white to-slate-50 px-4 py-3.5";

export function ContactSection() {
  const name = useSiteName();
  const channels = contactChannels(useSettings().data);

  return (
    <section id="kontak" className="relative overflow-hidden bg-ivory-gradient py-24 scroll-mt-28">
      <div className="divider-gold absolute left-0 right-0 top-0" />
      <div className="contour pointer-events-none absolute inset-0 opacity-22" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-64 w-64 rounded-full bg-teal/12 blur-[90px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-[6fr_6fr]">
          <div className="rounded-[28px] border border-slate-200/78 bg-white/82 p-6 shadow-card backdrop-blur-sm sm:p-8">
            <span className="section-label">
              <span className="h-px w-5 bg-teal" />
              Kontak
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-navy sm:text-[2.05rem]">
              Terhubung Langsung dengan Sekretariat {name}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-brand">
              Untuk kolaborasi kegiatan, verifikasi dokumen, maupun informasi organisasi, hubungi kami
              melalui kanal resmi berikut.
            </p>

            <div className="mt-6 space-y-3.5">
              {channels.map((channel) => {
                const Icon = channel.icon;
                const body = (
                  <>
                    <div className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal/12 text-teal">
                      <Icon size={16} aria-hidden />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-light">{channel.label}</p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-dark [overflow-wrap:anywhere]">{channel.value}</p>
                    </div>
                  </>
                );

                return channel.href ? (
                  <SmartLink key={channel.key} href={channel.href} className={`${rowClass} transition-all hover:-translate-y-0.5 hover:border-teal/35 hover:shadow-soft`}>
                    {body}
                    <ArrowRight size={16} className="ml-auto mt-1 shrink-0 text-teal/72 transition-transform group-hover:translate-x-1" aria-hidden />
                  </SmartLink>
                ) : (
                  <div key={channel.key} className={rowClass}>
                    {body}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative flex flex-col justify-center overflow-hidden rounded-[28px] border border-white/16 bg-dark-gradient p-6 shadow-elevated sm:p-8">
            <div className="dot-grid-dark pointer-events-none absolute inset-0 opacity-45" />
            <div className="pointer-events-none absolute -left-12 -top-8 h-44 w-44 rounded-full bg-gold/22 blur-[80px]" />
            <div className="pointer-events-none absolute -bottom-10 right-0 h-52 w-52 rounded-full bg-teal/18 blur-[85px]" />

            <div className="relative">
              <p className="section-label-light">
                <span className="h-px w-5 bg-teal-bright" />
                Kolaborasi
              </p>
              <h3 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-[2.1rem]">
                Kami terbuka untuk sinergi ilmiah, edukasi, dan advokasi kesehatan paru.
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-white/72">
                Kirimkan kebutuhan kerja sama Anda, termasuk seminar, workshop, kegiatan masyarakat, serta inisiatif
                peningkatan layanan respirasi, lewat formulir kontak.
              </p>

              <SmartLink
                href="/kontak?topic=kolaborasi"
                className="sheen-hover mt-7 inline-flex items-center gap-2 rounded-xl bg-teal-gradient px-5 py-3 text-sm font-semibold text-navy shadow-teal transition-opacity hover:opacity-90"
              >
                Kirim Permohonan Kolaborasi
                <ArrowRight size={15} />
              </SmartLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
