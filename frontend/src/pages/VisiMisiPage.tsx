import { Award, Eye, GraduationCap, Handshake, Shield, Sparkles, Target, Users } from "lucide-react";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { RevealOnScroll } from "@/components/pdpi/RevealOnScroll";
import { QueryView } from "@/components/pdpi/DataState";
import { useSettings, useSiteName } from "@/hooks/use-api";

const missionIcons = [GraduationCap, Award, Users, Handshake, Shield];

const nilaiData = [
  { letter: "P", title: "Professional", description: "Bekerja dengan standar tertinggi dalam pelayanan dan pengembangan ilmu kedokteran paru." },
  { letter: "D", title: "Dignity", description: "Menjunjung tinggi kehormatan profesi dokter spesialis paru Indonesia." },
  { letter: "P", title: "Proactive", description: "Aktif dalam inisiatif dan inovasi untuk kemajuan kesehatan paru nasional." },
  { letter: "I", title: "Integrity", description: "Jujur dan konsisten dalam setiap tindakan demi kepentingan pasien dan masyarakat." },
];

export default function VisiMisiPage() {
  const name = useSiteName();
  const query = useSettings();

  return (
    <PageShell title="Visi dan Misi" description={`Visi dan misi ${name}.`}>
      <PageHero
        config={{
          label: "Visi & Misi",
          title: "Visi & Misi",
          description: `Landasan dan arah gerak organisasi dalam mencapai tujuan, diterapkan oleh ${name}.`,
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Organisasi" }, { label: "Visi & Misi" }],
        }}
      />

      <QueryView query={query}>
        {(settings) => (
          <>
            {settings.vision ? (
              <SectionShell tone="white">
                <RevealOnScroll className="mx-auto max-w-4xl text-center">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gold/16 text-gold">
                    <Eye size={36} aria-hidden />
                  </div>
                  <p className="section-label mt-6 justify-center"><span className="h-px w-5 bg-teal" />Visi</p>
                  <h2 className="mt-4 font-display text-3xl font-bold leading-relaxed text-navy sm:text-4xl">“{settings.vision}”</h2>
                </RevealOnScroll>
              </SectionShell>
            ) : null}

            {settings.mission.length ? (
              <SectionShell tone="ivory">
                <RevealOnScroll className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal/12 text-teal">
                    <Target size={28} aria-hidden />
                  </div>
                  <h2 className="mt-4 font-display text-4xl font-bold text-navy">Misi</h2>
                  <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-brand">Langkah utama dalam menjalankan fungsi organisasi.</p>
                </RevealOnScroll>

                <ol className="mx-auto mt-10 grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {settings.mission.map((text, i) => {
                    const Icon = missionIcons[i % missionIcons.length];
                    return (
                      <li key={`${i}-${text}`}>
                        <RevealOnScroll delayMs={Math.min(i, 8) * 80} className="h-full">
                          <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-teal/35 hover:shadow-card">
                            <div className="flex items-start gap-4">
                              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gold/16">
                                <span className="font-display text-xl font-bold text-gold">{i + 1}</span>
                              </div>
                              <div className="flex-1">
                                <Icon size={18} className="mb-2 text-teal" aria-hidden />
                                <p className="text-sm leading-relaxed text-slate-brand">{text}</p>
                              </div>
                            </div>
                          </div>
                        </RevealOnScroll>
                      </li>
                    );
                  })}
                </ol>
              </SectionShell>
            ) : null}
          </>
        )}
      </QueryView>

      <SectionShell tone="white">
        <RevealOnScroll className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold/16 text-gold">
            <Sparkles size={28} aria-hidden />
          </div>
          <h2 className="mt-4 font-display text-4xl font-bold text-navy">Nilai-nilai PDPI</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-brand">Empat nilai inti yang menjadi landasan organisasi.</p>
        </RevealOnScroll>

        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-5 md:grid-cols-4">
          {nilaiData.map((item, i) => (
            <RevealOnScroll key={item.title} delayMs={i * 80}>
              <div className="group h-full rounded-2xl border border-slate-200 bg-ivory p-4 text-center transition-all hover:-translate-y-1 hover:border-gold/38 hover:shadow-card sm:p-6">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-dark-gradient transition-transform group-hover:scale-110">
                  <span className="font-display text-3xl font-bold text-white">{item.letter}</span>
                </div>
                <p className="mt-4 font-display text-lg font-bold text-navy">{item.title}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-brand">{item.description}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll className="mx-auto mt-14 max-w-2xl text-center">
          <div className="rounded-3xl bg-dark-gradient px-8 py-8">
            <p className="text-xs uppercase tracking-[0.3em] text-white/66">Motto</p>
            <p className="mt-3 font-display text-3xl font-bold italic text-gold-light sm:text-4xl">"Saya Bangga, Saya PDPI"</p>
          </div>
        </RevealOnScroll>
      </SectionShell>
    </PageShell>
  );
}
