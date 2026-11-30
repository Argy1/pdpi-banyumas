import { BadgeCheck, ShieldCheck, Stethoscope, Users } from "lucide-react";

const boardRoles = [
  {
    group: "Pengurus Inti",
    tone: "from-teal/15 to-emerald-500/10",
    items: [
      "Ketua: Dr. A. Farih Raharjo, SpP(K), M.Kes, FISR",
      "Wakil Ketua: Dr. Widayanto, SpP, FISR",
      "Sekretaris: Dr. Artrien Adhiputri, SpP(K), M.Biomed, FISR",
      "Bendahara: Prof. DR. Dr. Yusuf Subagio Sutanto, SpP(K), FISR",
    ],
  },
  {
    group: "Bidang Program",
    tone: "from-sky-500/15 to-indigo-500/10",
    items: [
      "Bidang Ilmiah",
      "Bidang Kesejahteraan & Pembinaan Anggota",
      "Bidang Pengabdian Masyarakat",
      "Bidang Hubungan Masyarakat",
    ],
  },
  {
    group: "Bidang Etika/Hukum",
    tone: "from-gold/18 to-terra/12",
    items: [
      "Ketua: Dr. Chrisrianto Edi Nugroho, SpP, FISR",
      "Sekretaris: Dr. Magdalena Sutanto, SpP, M.Kes, FISR",
      "Anggota lintas senior pulmonologi cabang",
      "Fokus etika, hukum, dan pembelaan anggota",
    ],
  },
];

const highlights = [
  {
    icon: ShieldCheck,
    title: "Masa Bhakti 2025-2028",
    desc: "Kepengurusan disusun untuk menjaga kesinambungan program klinis, ilmiah, dan organisasi.",
  },
  {
    icon: Stethoscope,
    title: "Kolaborasi Lintas Fasilitas",
    desc: "Mendorong sinergi rumah sakit, kampus, dan jejaring profesi respirasi di Surakarta.",
  },
  {
    icon: Users,
    title: "Tim Kerja Responsif",
    desc: "Struktur kerja dibagi per-bidang agar layanan anggota dan kegiatan berjalan lebih cepat.",
  },
];

export function ManagementSection() {
  return (
    <section id="pengurus" className="relative overflow-hidden bg-white py-24 scroll-mt-28">
      <div className="divider-teal absolute left-0 right-0 top-0" />
      <div className="dot-grid pointer-events-none absolute inset-y-0 right-0 w-1/3 opacity-30" />
      <div className="pointer-events-none absolute -left-12 top-20 h-44 w-44 rounded-full bg-teal/12 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:items-start">
          <div className="space-y-5">
            <span className="section-label">
              <span className="h-px w-5 bg-teal" />
              Kepengurusan
            </span>
            <h2 className="font-display text-3xl font-bold leading-tight text-navy sm:text-[2.15rem]">
              Tim Pengurus PDPI Cabang Surakarta Periode 2025-2028
            </h2>
            <p className="text-[15px] leading-relaxed text-slate-brand">
              Struktur kepengurusan dirancang untuk menjaga tata kelola organisasi yang profesional
              sekaligus mempercepat dampak program respirasi di tingkat layanan, pendidikan, dan masyarakat.
            </p>
          </div>

          <div className="space-y-4">
            {boardRoles.map((role) => (
              <div
                key={role.group}
                className={`rounded-3xl border border-slate-200 bg-gradient-to-br ${role.tone} p-5 shadow-soft`}
              >
                <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-navy">
                  <BadgeCheck size={15} className="text-teal" />
                  {role.group}
                </p>
                <ul className="space-y-2.5 text-sm text-slate-dark">
                  {role.items.map((item) => (
                    <li key={item} className="rounded-xl border border-white/55 bg-white/70 px-3 py-2">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-5 shadow-xs transition-all hover:-translate-y-1 hover:shadow-card"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal/10 text-teal">
                  <Icon size={18} />
                </div>
                <p className="font-display text-lg font-semibold text-navy">{item.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-brand">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
