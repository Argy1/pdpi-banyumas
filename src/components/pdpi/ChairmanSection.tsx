import { ArrowRight, Quote } from "lucide-react";

function ChairmanPortrait() {
  return (
    <div className="relative min-h-[440px] overflow-hidden rounded-[30px] border border-white/15 bg-gradient-to-br from-navy-dark via-navy to-navy-surface shadow-card">
      <div className="diagonal-lines absolute inset-0 opacity-30" />
      <div className="absolute -right-14 top-0 h-44 w-44 rounded-full bg-teal/18 blur-[70px]" />
      <div className="absolute -left-10 bottom-8 h-36 w-36 rounded-full bg-gold/15 blur-[65px]" />

      <div className="absolute inset-0 flex items-center justify-center p-8">
        <div className="h-[310px] w-[310px] overflow-hidden rounded-full border-4 border-teal/60 shadow-elevated">
          <img src="/logo-pdpi-hd.png" alt="Logo PDPI" className="h-full w-full bg-white object-contain p-6" />
        </div>
      </div>

      <div className="absolute bottom-5 left-4 right-4 rounded-2xl border border-white/14 bg-white/9 p-4 backdrop-blur-sm">
        <p className="font-display text-sm font-semibold text-white">Dr. A. Farih Raharjo, SpP(K), M.Kes, FISR</p>
        <p className="mt-1 text-[11px] font-medium text-teal-bright">Ketua PDPI Cabang Surakarta, Periode 2025-2028</p>
      </div>
    </div>
  );
}

export function ChairmanSection() {
  return (
    <section id="tentang" className="relative overflow-hidden bg-ivory-gradient py-24 scroll-mt-28 lg:py-28">
      <div className="divider-gold absolute left-0 right-0 top-0" />
      <div className="dot-grid pointer-events-none absolute right-0 top-0 h-full w-1/3 opacity-24" />
      <div className="pointer-events-none absolute left-0 top-10 h-[280px] w-[280px] rounded-full bg-gold/12 blur-[90px]" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[5fr_7fr] lg:items-center">
        <ChairmanPortrait />

        <div className="space-y-6">
          <div>
            <span className="section-label">
              <span className="h-px w-5 bg-teal" />
              Sambutan Ketua
            </span>
            <h2 className="mt-3 max-w-[18ch] font-display text-3xl font-bold leading-[1.14] text-navy sm:text-[2.15rem]">
              Membangun budaya layanan respirasi yang ilmiah, hangat, dan berdampak.
            </h2>
          </div>

          <p className="text-[15px] leading-relaxed text-slate-brand">
            Selamat datang di laman resmi PDPI Cabang Surakarta. Kami hadir sebagai rumah profesional
            dokter spesialis paru yang menjunjung integritas klinis, pembelajaran berkelanjutan,
            serta kolaborasi antarlembaga kesehatan di seluruh Surakarta.
          </p>

          <div className="relative rounded-2xl border border-teal/20 bg-white p-5 pl-6 shadow-soft">
            <div className="absolute bottom-4 left-0 top-4 w-1 rounded-full bg-teal-gradient" />
            <Quote size={22} className="absolute right-4 top-4 text-teal/15" fill="currentColor" />
            <p className="pr-6 font-display text-lg italic leading-relaxed text-navy">
              "Kualitas pelayanan respirasi terbaik lahir dari ilmu yang terus diperbarui,
              kepedulian yang tulus, dan kerja bersama yang konsisten."
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              ["1.200+", "Anggota Aktif"],
              ["15", "Wilayah Cakupan"],
              ["90+", "Kegiatan Tahunan"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-xl border border-border bg-white px-3 py-3 text-center shadow-xs">
                <p className="font-display text-xl font-bold text-navy">{value}</p>
                <p className="mt-1 text-[11px] text-slate-brand">{label}</p>
              </div>
            ))}
          </div>

          <p className="text-[15px] leading-relaxed text-slate-brand">
            Kami mengajak anggota, mitra, dan pemangku kepentingan untuk bergerak bersama membangun ekosistem
            kesehatan paru yang inklusif, modern, dan dekat dengan kebutuhan masyarakat.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#kontak"
              className="sheen-hover inline-flex items-center gap-2 rounded-xl bg-navy px-6 py-3.5 text-sm font-semibold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-navy-light"
            >
              Hubungi Pengurus
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
