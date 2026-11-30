import { Building2, Calendar, MapPin, Users } from "lucide-react";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { RevealOnScroll } from "@/components/pdpi/RevealOnScroll";

const milestones = [
  { year: "1973", event: "Pendirian PDPI dengan nama Ikatan Dokter Paru Indonesia di Jakarta." },
  { year: "1985", event: "Kongres Nasional pertama PDPI diselenggarakan di Jakarta." },
  { year: "1990", event: "Perubahan nama resmi menjadi Perhimpunan Dokter Paru Indonesia." },
  { year: "2000", event: "Ekspansi ke 30+ provinsi melalui pembentukan cabang regional." },
  { year: "2001", event: "PDPI Cabang Surakarta resmi dibentuk untuk wilayah eks-Karesidenan Surakarta." },
  { year: "2010", event: "Pendirian Rumah PDPI sebagai sekretariat pusat di Cipinang, Jakarta." },
  { year: "2020", event: "Transformasi digital nasional dan peluncuran platform e-learning PDPI." },
  { year: "2025", event: "PDPI mencapai 1.796 anggota aktif di 30 cabang seluruh Indonesia." },
];

const bodyParagraphs = [
  "Perhimpunan Dokter Paru Indonesia (PDPI) — dalam bahasa Inggris The Indonesian Society of Respirology (ISR) — adalah wadah tunggal perhimpunan semua dokter spesialis penyakit paru dan pernapasan di Indonesia, di bawah naungan Ikatan Dokter Indonesia.",
  "PDPI didirikan pada tanggal 8 September 1973 dengan nama Ikatan Dokter Paru Indonesia. Sekretariat PDPI berkedudukan di Jakarta. Jumlah anggota PDPI sampai dengan Desember 2025 tercatat sebanyak 1.796 orang.",
  "Tujuan didirikannya PDPI adalah membantu upaya bangsa Indonesia untuk mencapai taraf yang setinggi-tingginya di bidang kesehatan paru dan pernapasan melalui peningkatan mutu pengetahuan dan keterampilan, meningkatkan kesejahteraan, serta memupuk keakraban anggota.",
  "Untuk mencapai tujuan tersebut PDPI melakukan berbagai usaha seperti menyelenggarakan kegiatan pendidikan, pelatihan, penelitian, dan kegiatan ilmiah secara berkala. PDPI Cabang Surakarta menjadi simpul kolaborasi profesi di wilayah eks-Karesidenan Surakarta sejak tahun 2001.",
];

const facts = [
  { icon: Calendar, label: "Tanggal Berdiri", value: "8 September 1973", tone: "bg-teal/10 text-teal" },
  { icon: MapPin, label: "Kedudukan", value: "Jakarta, Indonesia", tone: "bg-gold/15 text-gold" },
  { icon: Users, label: "Jumlah Anggota", value: "1.796 Dokter Spesialis Paru", tone: "bg-teal/10 text-teal" },
  { icon: Building2, label: "Jumlah Cabang", value: "30 Cabang Provinsi", tone: "bg-terra/15 text-terra" },
];

export default function SejarahPage() {
  return (
    <PageShell>
      <PageHero
        config={{
          label: "Sejarah Organisasi",
          title: "Sejarah PDPI",
          description: "Perjalanan lebih dari 50 tahun mengabdi untuk kesehatan paru Indonesia — dari pendirian tahun 1973 hingga jejaring 30 cabang termasuk Cabang Surakarta.",
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Organisasi" }, { label: "Sejarah" }],
          stats: [
            { label: "Tahun Berdiri", value: 52 },
            { label: "Anggota Aktif", value: 1796 },
            { label: "Cabang Nasional", value: 30 },
            { label: "Tonggak Sejarah", value: 8 },
          ],
        }}
      />

      <SectionShell tone="white">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <RevealOnScroll>
            <p className="section-label"><span className="h-px w-5 bg-teal" />Sejarah Organisasi</p>
            <h2 className="mt-3 font-display text-4xl font-bold text-navy">
              Perjalanan <span className="text-teal">PDPI</span>
            </h2>
            <div className="mt-6 space-y-4">
              {bodyParagraphs.map((paragraph, i) => (
                <p key={i} className="text-sm leading-relaxed text-slate-brand sm:text-base">
                  {paragraph}
                </p>
              ))}
            </div>
          </RevealOnScroll>

          <RevealOnScroll className="rounded-3xl border border-slate-200 bg-ivory p-7 shadow-soft" delayMs={120}>
            <h3 className="font-display text-2xl font-bold text-navy">Fakta Singkat</h3>
            <div className="mt-6 space-y-5">
              {facts.map(({ icon: Icon, label, value, tone }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl ${tone}`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-brand">{label}</p>
                    <p className="mt-0.5 font-semibold text-navy">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </SectionShell>

      <SectionShell tone="ivory">
        <div className="text-center">
          <p className="section-label justify-center"><span className="h-px w-5 bg-teal" />Tonggak Sejarah</p>
          <h2 className="mt-3 font-display text-4xl font-bold text-navy">Perjalanan Lima Dekade</h2>
        </div>

        <div className="mx-auto mt-12 max-w-4xl">
          <div className="relative">
            <div className="absolute left-[7.5rem] top-0 hidden h-full w-px bg-gradient-to-b from-teal/40 via-gold/40 to-teal/40 sm:block" />
            {milestones.map((item, i) => (
              <RevealOnScroll key={item.year} delayMs={i * 60}>
                <div className="flex flex-col gap-3 border-b border-slate-200 py-5 last:border-0 sm:flex-row sm:items-start sm:gap-6">
                  <div className="w-[7.5rem] flex-shrink-0">
                    <span className="font-display text-3xl font-bold text-teal">{item.year}</span>
                  </div>
                  <div className="hidden h-3 w-3 flex-shrink-0 rounded-full bg-gold ring-4 ring-gold/20 sm:mt-2.5 sm:block" />
                  <p className="flex-1 text-sm leading-relaxed text-navy sm:text-base">{item.event}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </SectionShell>
    </PageShell>
  );
}
