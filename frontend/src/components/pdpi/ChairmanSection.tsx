import { ArrowRight, Quote } from "lucide-react";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { useManagement, useSettings, useSiteName } from "@/hooks/use-api";
import { paragraphs } from "@/lib/format";

function ChairmanPortrait({ photoUrl, name, caption }: { photoUrl: string | null; name: string | null; caption: string }) {
  return (
    <div className="relative min-h-[440px] overflow-hidden rounded-[30px] border border-white/16 bg-gradient-to-br from-navy-dark via-navy to-navy-surface shadow-card">
      {photoUrl ? (
        <img src={photoUrl} alt={name ? `Foto ${name}` : "Foto ketua cabang"} className="absolute inset-0 h-full w-full object-cover object-top" />
      ) : (
        <>
          <div className="diagonal-lines absolute inset-0 opacity-30" />
          <div className="absolute -right-14 top-0 h-44 w-44 rounded-full bg-teal/18 blur-[70px]" />
          <div className="absolute -left-10 bottom-8 h-36 w-36 rounded-full bg-gold/16 blur-[65px]" />
          <div className="absolute inset-0 flex items-center justify-center p-8 pb-24">
            <div className="aspect-square w-full max-w-[290px] overflow-hidden rounded-full border-4 border-teal/58 shadow-elevated">
              <img src="/logo-pdpi.webp" alt="Logo PDPI" className="h-full w-full bg-white object-contain p-6" />
            </div>
          </div>
        </>
      )}

      <div className="absolute bottom-5 left-4 right-4 rounded-2xl border border-white/14 bg-navy-dark/72 p-4 backdrop-blur-sm">
        {name ? <p className="font-display text-sm font-semibold text-white">{name}</p> : null}
        <p className="mt-1 text-[11px] font-medium text-teal-bright">{caption}</p>
      </div>
    </div>
  );
}

export function ChairmanSection() {
  const siteName = useSiteName();
  const chairman = useSettings().data?.chairman;
  const period = useManagement().data?.period;

  if (!chairman?.name && !chairman?.greeting) return null;

  // Tanpa sambutan dari ketua, teksnya berupa sapaan organisasi, bukan kutipan atas nama ketua.
  const greeting = paragraphs(chairman.greeting);
  const caption = `Ketua ${siteName}${period ? `, Masa Bakti ${period.label}` : ""}`;

  return (
    <section id="tentang" className="relative overflow-hidden bg-ivory-gradient py-24 scroll-mt-28 lg:py-28">
      <div className="divider-gold absolute left-0 right-0 top-0" />
      <div className="dot-grid pointer-events-none absolute right-0 top-0 h-full w-1/3 opacity-24" />
      <div className="pointer-events-none absolute left-0 top-10 h-[280px] w-[280px] rounded-full bg-gold/12 blur-[90px]" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[5fr_7fr] lg:items-center">
        <ChairmanPortrait photoUrl={chairman.photoUrl} name={chairman.name} caption={caption} />

        <div className="space-y-6">
          <div>
            <span className="section-label">
              <span className="h-px w-5 bg-teal" />
              {greeting.length ? "Sambutan Ketua" : "Ketua Cabang"}
            </span>
            <h2 className="mt-3 max-w-[22ch] font-display text-3xl font-bold leading-[1.14] text-navy sm:text-[2.15rem]">
              {chairman.greetingTitle || `Selamat datang di ${siteName}`}
            </h2>
          </div>

          {(greeting.length ? greeting : [`Laman resmi ${siteName} memuat informasi organisasi, susunan pengurus, agenda kegiatan, berita, dan dokumen cabang.`]).map(
            (text) => (
              <p key={text} className="text-[15px] leading-relaxed text-slate-brand">
                {text}
              </p>
            ),
          )}

          {chairman.quote ? (
            <div className="relative rounded-2xl border border-teal/22 bg-white p-5 pl-6 shadow-soft">
              <div className="absolute bottom-4 left-0 top-4 w-1 rounded-full bg-teal-gradient" />
              <Quote size={22} className="absolute right-4 top-4 text-teal/16" fill="currentColor" aria-hidden />
              <blockquote className="pr-6 font-display text-lg italic leading-relaxed text-navy">“{chairman.quote}”</blockquote>
            </div>
          ) : null}

          <div className="flex flex-wrap gap-3">
            <SmartLink
              href="/kontak"
              className="sheen-hover inline-flex items-center gap-2 rounded-xl bg-navy px-6 py-3.5 text-sm font-semibold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-navy-light"
            >
              Hubungi Pengurus
              <ArrowRight size={15} />
            </SmartLink>
          </div>
        </div>
      </div>
    </section>
  );
}
