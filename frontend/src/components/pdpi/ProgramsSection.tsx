import { ArrowRight, GraduationCap, Handshake, HeartPulse, Microscope } from "lucide-react";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { useSiteName } from "@/hooks/use-api";

const programs = [
  {
    icon: GraduationCap,
    title: "Pendidikan & Pelatihan",
    desc: "CPD/CME terstruktur, workshop klinis, dan pelatihan kompetensi untuk peningkatan standar layanan respirasi.",
    tags: ["CPD", "Workshop", "Sertifikasi"],
    tone: "text-teal",
    bg: "bg-teal/10",
    tag: "bg-teal/12 text-teal",
    featured: true,
  },
  {
    icon: Microscope,
    title: "Kegiatan Ilmiah",
    desc: "Forum ilmiah berkala, simposium regional, dan publikasi yang mendorong budaya riset klinis.",
    tags: ["Simposium", "Seminar", "Riset"],
    tone: "text-gold",
    bg: "bg-gold/12",
    tag: "bg-gold/15 text-gold",
  },
  {
    icon: HeartPulse,
    title: "Pengabdian Masyarakat",
    desc: "Skrining, edukasi, dan pendampingan kesehatan paru bagi masyarakat.",
    tags: ["TB", "PPOK", "Edukasi"],
    tone: "text-terra",
    bg: "bg-terra/12",
    tag: "bg-terra/14 text-terra",
  },
  {
    icon: Handshake,
    title: "Kemitraan & Advokasi",
    desc: "Sinergi bersama rumah sakit, dinas kesehatan, dan institusi akademik untuk mendorong kebijakan respirasi.",
    tags: ["Kolaborasi", "Jejaring", "Advokasi"],
    tone: "text-teal",
    bg: "bg-teal/10",
    tag: "bg-white/12 text-white/82",
  },
];

export function ProgramsSection() {
  const name = useSiteName();

  return (
    <section id="program" className="relative overflow-hidden bg-dark-gradient py-24 lg:py-28">
      <div className="contour pointer-events-none absolute inset-0 opacity-20" />
      <div className="dot-grid-dark pointer-events-none absolute inset-0 opacity-45" />
      <div className="pointer-events-none absolute left-1/4 top-0 h-[340px] w-[340px] rounded-full bg-teal/12 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="section-label-light">
              <span className="h-px w-5 bg-teal-bright" />
              Program Unggulan
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-[2.2rem]">Pilar kerja {name}</h2>
          </div>
          <SmartLink href="/program" className="animated-link inline-flex items-center gap-2 text-sm font-semibold text-teal-bright hover:text-white">
            Seluruh Program
            <ArrowRight size={14} />
          </SmartLink>
        </div>

        <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-6">
          {programs.map((program) => {
            const Icon = program.icon;
            const featuredCard = program.featured;
            return (
              <article
                key={program.title}
                className={`card-hover sheen-hover group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/6 p-6 backdrop-blur-sm ${
                  featuredCard ? "xl:col-span-3" : "xl:col-span-1"
                }`}
              >
                <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-white/26 to-transparent opacity-60" />
                {featuredCard && (
                  <span className="mb-4 inline-flex w-fit rounded-full border border-teal/35 bg-teal/14 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-teal-bright">
                    Program Prioritas
                  </span>
                )}

                <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${program.bg} ${program.tone}`}>
                  <Icon size={22} />
                </div>
                <h3 className={`font-display font-bold text-white ${featuredCard ? "text-[1.6rem] leading-tight" : "text-[1.2rem]"}`}>
                  {program.title}
                </h3>
                <p className={`mt-2 leading-relaxed text-white/66 ${featuredCard ? "text-[15px] max-w-[56ch]" : "text-sm"}`}>{program.desc}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {program.tags.map((tag) => (
                    <span key={tag} className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${program.tag}`}>
                      {tag}
                    </span>
                  ))}
                </div>
                {featuredCard && (
                  <SmartLink href="/program" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-bright hover:text-white">
                    Pelajari detail program
                    <ArrowRight size={14} />
                  </SmartLink>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
