import { ArrowRight, Clock3, FileText, User } from "lucide-react";

const featuredArticle = {
  category: "Riset dan Inovasi",
  title: "PDPI Surakarta memulai inisiatif skrining paru berbasis AI di jejaring rumah sakit rujukan",
  excerpt:
    "Inisiatif ini mempertemukan klinisi, akademisi, dan tim data untuk mempercepat deteksi dini serta memperkuat quality control layanan respirasi di Surakarta.",
  author: "Tim Publikasi PDPI Surakarta",
  date: "20 Maret 2026",
  readTime: "5 menit",
};

const articles = [
  {
    category: "Kebijakan",
    title: "Pembaruan rekomendasi tata laksana PPOK untuk fasilitas layanan primer",
    author: "Komite Ilmiah",
    readTime: "4 menit",
  },
  {
    category: "Edukasi",
    title: "Panduan komunikasi risiko gangguan respirasi untuk keluarga pasien",
    author: "Divisi Edukasi",
    readTime: "3 menit",
  },
  {
    category: "Organisasi",
    title: "Laporan kegiatan triwulan PDPI Surakarta dan capaian kolaborasi wilayah",
    author: "Sekretariat",
    readTime: "6 menit",
  },
];

const documents = [
  { label: "Pedoman klinis penanganan PPOK 2026", href: "/dokumen" },
  { label: "Form keanggotaan dan pembaruan kredensial", href: "/dokumen" },
];

export function NewsSection() {
  return (
    <section id="berita" className="relative overflow-hidden bg-white py-24 lg:py-28">
      <div className="divider-gold absolute left-0 right-0 top-0" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-[260px] w-[260px] rounded-full bg-teal/8 blur-[90px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="section-label">
              <span className="h-px w-5 bg-teal" />
              Berita dan Publikasi
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-navy sm:text-[2.1rem]">Wawasan terbaru dari organisasi</h2>
          </div>
          <a href="/berita" className="animated-link inline-flex items-center gap-2 text-sm font-semibold text-teal hover:text-teal-light">
            Semua Berita
            <ArrowRight size={14} />
          </a>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <article className="card-hover overflow-hidden rounded-3xl border border-border bg-white shadow-card lg:col-span-2">
            <div className="relative h-52 bg-gradient-to-br from-teal/78 via-navy to-navy-dark">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,hsl(40_68%_56%_/_0.22),transparent_42%)]" />
              <span className="absolute left-4 top-4 rounded-full bg-teal px-3 py-1 text-xs font-bold text-white">{featuredArticle.category}</span>
            </div>
            <div className="space-y-4 p-6">
              <h3 className="max-w-[30ch] font-display text-2xl font-bold leading-snug text-navy">{featuredArticle.title}</h3>
              <p className="text-sm leading-relaxed text-slate-brand">{featuredArticle.excerpt}</p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-light">
                <span className="inline-flex items-center gap-1.5">
                  <User size={12} />
                  {featuredArticle.author}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 size={12} />
                  {featuredArticle.date}
                </span>
                <span>{featuredArticle.readTime}</span>
              </div>
            </div>
          </article>

          <div className="flex flex-col gap-3.5">
            {articles.map((article, index) => (
              <article key={article.title} className="group rounded-2xl border border-border bg-ivory p-5 shadow-soft transition-all hover:border-teal/30 hover:bg-teal/5">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-teal">{article.category}</span>
                  <span className="text-[10px] text-slate-light">0{index + 1}</span>
                </div>
                <h4 className="text-sm font-semibold leading-snug text-navy transition-colors group-hover:text-teal">{article.title}</h4>
                <div className="mt-2 flex items-center gap-2 text-xs text-slate-light">
                  <User size={11} />
                  <span className="truncate">{article.author}</span>
                  <span>•</span>
                  <span>{article.readTime}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div id="dokumen" className="mt-8 rounded-3xl border border-border bg-ivory p-6 shadow-soft">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h3 className="font-display text-2xl font-bold text-navy">Dokumen populer</h3>
            <a href="/dokumen" className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal hover:text-teal-light">
              Arsip Lengkap
              <ArrowRight size={13} />
            </a>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {documents.map((doc) => (
              <a
                key={doc.label}
                href={doc.href}
                className="group rounded-xl border border-border bg-white p-4 text-sm font-medium text-navy shadow-xs transition-all hover:-translate-y-0.5 hover:border-teal/35 hover:bg-teal/4"
              >
                <span className="inline-flex items-center gap-2">
                  <FileText size={14} className="text-teal" />
                  {doc.label}
                </span>
                <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-teal opacity-0 transition-opacity group-hover:opacity-100">
                  Baca dokumen
                  <ArrowRight size={11} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
