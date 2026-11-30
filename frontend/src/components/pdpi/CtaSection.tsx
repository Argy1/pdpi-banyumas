import { ArrowRight, Mail } from "lucide-react";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { useSettings } from "@/hooks/use-api";

export function CtaSection() {
  const membershipUrl = useSettings().data?.membershipUrl;

  return (
    <section className="relative overflow-hidden bg-hero-gradient py-24 lg:py-28">
      <div className="contour pointer-events-none absolute inset-0 opacity-22" />
      <div className="divider-gold absolute left-0 right-0 top-0" />
      <div className="pointer-events-none absolute -left-12 bottom-0 h-[260px] w-[260px] rounded-full bg-teal/14 blur-[90px]" />
      <div className="pointer-events-none absolute right-0 top-0 h-[300px] w-[300px] rounded-full bg-gold/16 blur-[100px]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,hsl(220_65%_7%_/_0.10)_0%,hsl(220_65%_7%_/_0.45)_100%)]" />

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-teal/35 bg-teal/12 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-teal-bright">
          Kolaborasi Terbuka
        </span>

        <h2 className="mt-6 font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[3.4rem]">
          Bersama memperkuat masa depan layanan kesehatan paru
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/66 sm:text-base">
          Bergabunglah sebagai anggota, mitra kegiatan, atau kolaborator publikasi untuk memperluas
          dampak ilmiah dan pelayanan kesehatan paru yang berkualitas.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <SmartLink
            href="/kontak"
            className="sheen-hover inline-flex items-center gap-2.5 rounded-xl bg-teal-gradient px-6 py-3.5 text-sm font-semibold text-navy shadow-teal transition-all hover:-translate-y-0.5 hover:opacity-94"
          >
            <Mail size={16} />
            Hubungi Sekretariat
            <ArrowRight size={15} />
          </SmartLink>
          {membershipUrl ? (
            <SmartLink
              href={membershipUrl}
              className="inline-flex items-center gap-2 rounded-xl border border-white/24 bg-white/6 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-white/38 hover:bg-white/12"
            >
              Informasi Keanggotaan
            </SmartLink>
          ) : null}
        </div>
      </div>
    </section>
  );
}
