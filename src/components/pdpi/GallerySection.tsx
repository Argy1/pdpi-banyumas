import { ArrowRight, ZoomIn } from "lucide-react";

const galleryItems = [
  {
    title: "Forum Respirasi Surakarta",
    category: "Kegiatan Ilmiah",
    size: "md:col-span-2 md:row-span-2 min-h-[340px]",
    gradient: "from-navy via-teal/70 to-navy-dark",
  },
  { title: "Workshop Spirometri", category: "Pelatihan", size: "min-h-[165px]", gradient: "from-teal to-navy" },
  { title: "Bakti Sosial Paru", category: "Pengabdian", size: "min-h-[165px]", gradient: "from-terra/80 to-navy" },
  { title: "Seminar Klinis", category: "Seminar", size: "min-h-[188px]", gradient: "from-gold/70 to-navy" },
  { title: "Pelantikan Pengurus", category: "Organisasi", size: "min-h-[188px]", gradient: "from-navy-light to-teal" },
  { title: "Kolaborasi Mitra Wilayah", category: "Kemitraan", size: "md:col-span-2 min-h-[180px]", gradient: "from-teal/60 via-navy to-navy-dark" },
];

export function GallerySection() {
  return (
    <section id="galeri" className="relative overflow-hidden bg-ivory py-24 lg:py-28">
      <div className="divider-teal absolute left-0 right-0 top-0" />
      <div className="pointer-events-none absolute right-0 top-0 h-[240px] w-[240px] rounded-full bg-gold/9 blur-[85px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="section-label">
              <span className="h-px w-5 bg-teal" />
              Galeri Preview
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-navy sm:text-[2.1rem]">Momen kegiatan PDPI Surakarta</h2>
          </div>
          <a href="#galeri" className="animated-link inline-flex items-center gap-2 text-sm font-semibold text-teal hover:text-teal-light">
            Lihat Galeri Lengkap
            <ArrowRight size={14} />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
          {galleryItems.map((item, index) => (
            <article key={item.title} className={`group relative overflow-hidden rounded-2xl shadow-soft ${item.size}`}>
              <div className={`relative h-full w-full bg-gradient-to-br ${item.gradient}`}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,hsl(0_0%_100%_/_0.20),transparent_40%)]" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
                <div className="absolute inset-0 bg-navy/0 transition-colors duration-300 group-hover:bg-teal/24" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/22 backdrop-blur-sm">
                    <ZoomIn size={16} className="text-white" />
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <span className="mb-1.5 inline-block rounded-full border border-white/22 bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-white">
                    {item.category}
                  </span>
                  <p className={`font-semibold text-white ${index === 0 ? "text-base" : "text-sm"}`}>{item.title}</p>
                  {index === 0 && <p className="mt-1 text-xs text-white/70">Dokumentasi utama kegiatan cabang</p>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
