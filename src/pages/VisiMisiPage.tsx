import { Award, Eye, GraduationCap, Handshake, Shield, Sparkles, Target, Users } from "lucide-react";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { RevealOnScroll } from "@/components/pdpi/RevealOnScroll";

const visionText =
  "Menjadi organisasi profesi dokter paru yang profesional, berintegritas dan terdepan dalam mendukung pencapaian kesehatan paru masyarakat Indonesia setinggi-tingginya.";

const misiData = [
  { number: 1, icon: GraduationCap, description: "Melaksanakan kegiatan pendidikan berkelanjutan, penelitian dan pengabdian masyarakat di bidang kesehatan paru sesuai perkembangan teknologi kesehatan." },
  { number: 2, icon: Award, description: "Melaksanakan standarisasi kompetensi yang berkesinambungan bagi dokter paru di Indonesia." },
  { number: 3, icon: Users, description: "Meningkatkan rasa kebanggaan terhadap organisasi profesi, hubungan kekeluargaan dan kesejahteraan anggota perhimpunan dokter paru." },
  { number: 4, icon: Handshake, description: "Meningkatkan kerjasama dengan institusi nasional dan internasional dalam peningkatan kesehatan paru." },
  { number: 5, icon: Shield, description: "Menjalankan peran aktif dalam sistem Jaminan Kesehatan Nasional khususnya terkait kesehatan paru dan pernapasan." },
];

const nilaiData = [
  { letter: "P", title: "Professional", description: "Bekerja dengan standar tertinggi dalam pelayanan dan pengembangan ilmu kedokteran paru." },
  { letter: "D", title: "Dignity", description: "Menjunjung tinggi kehormatan profesi dokter spesialis paru Indonesia." },
  { letter: "P", title: "Proactive", description: "Aktif dalam inisiatif dan inovasi untuk kemajuan kesehatan paru nasional." },
  { letter: "I", title: "Integrity", description: "Jujur dan konsisten dalam setiap tindakan demi kepentingan pasien dan masyarakat." },
];

export default function VisiMisiPage() {
  return (
    <PageShell>
      <PageHero
        config={{
          label: "Visi & Misi",
          title: "Visi & Misi PDPI",
          description: "Landasan dan arah gerak organisasi dalam mencapai tujuan — diturunkan dari pusat dan diimplementasikan oleh PDPI Cabang Surakarta.",
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Organisasi" }, { label: "Visi & Misi" }],
          stats: [
            { label: "Pilar Misi", value: 5 },
            { label: "Nilai Inti", value: 4 },
            { label: "Tahun Mengabdi", value: 52 },
          ],
        }}
      />

      {/* Visi */}
      <SectionShell tone="white">
        <RevealOnScroll className="mx-auto max-w-4xl text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gold/15 text-gold">
            <Eye size={36} />
          </div>
          <p className="section-label justify-center mt-6"><span className="h-px w-5 bg-teal" />Visi</p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-relaxed text-navy sm:text-4xl">
            "{visionText}"
          </h2>
        </RevealOnScroll>
      </SectionShell>

      {/* Misi */}
      <SectionShell tone="ivory">
        <RevealOnScroll className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal/10 text-teal">
            <Target size={28} />
          </div>
          <h2 className="mt-4 font-display text-4xl font-bold text-navy">Misi PDPI</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-brand">
            Lima pilar utama dalam menjalankan fungsi organisasi.
          </p>
        </RevealOnScroll>

        <div className="mx-auto mt-10 grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-3">
          {misiData.map((item, i) => {
            const Icon = item.icon;
            return (
              <RevealOnScroll key={item.number} delayMs={i * 80}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-teal/30 hover:shadow-card">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gold/15">
                      <span className="font-display text-xl font-bold text-gold">{item.number}</span>
                    </div>
                    <div className="flex-1">
                      <Icon size={18} className="mb-2 text-teal" />
                      <p className="text-sm leading-relaxed text-slate-brand">{item.description}</p>
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </SectionShell>

      {/* Nilai */}
      <SectionShell tone="white">
        <RevealOnScroll className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold/15 text-gold">
            <Sparkles size={28} />
          </div>
          <h2 className="mt-4 font-display text-4xl font-bold text-navy">Nilai-nilai PDPI</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-brand">
            Empat nilai inti yang menjadi landasan organisasi.
          </p>
        </RevealOnScroll>

        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-5 md:grid-cols-4">
          {nilaiData.map((item, i) => (
            <RevealOnScroll key={item.title + i} delayMs={i * 80}>
              <div className="group h-full rounded-2xl border border-slate-200 bg-ivory p-6 text-center transition-all hover:-translate-y-1 hover:border-gold/40 hover:shadow-card">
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
            <p className="text-xs uppercase tracking-[0.3em] text-white/60">Motto</p>
            <p className="mt-3 font-display text-3xl font-bold italic text-gold-light sm:text-4xl">
              "Saya Bangga, Saya PDPI"
            </p>
          </div>
        </RevealOnScroll>
      </SectionShell>
    </PageShell>
  );
}
