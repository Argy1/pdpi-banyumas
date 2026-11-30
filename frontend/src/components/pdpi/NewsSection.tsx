import { ArrowRight, Clock3, Download, FileText, User } from "lucide-react";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { useHome } from "@/hooks/use-api";
import { formatDate } from "@/lib/format";

export function NewsSection() {
  const data = useHome().data;
  const news = data?.news ?? [];
  const documents = data?.documents ?? [];

  if (!news.length && !documents.length) return null;

  const [featured, ...articles] = news;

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
          <SmartLink href="/berita" className="animated-link inline-flex items-center gap-2 text-sm font-semibold text-teal hover:text-teal-light">
            Semua Berita
            <ArrowRight size={14} />
          </SmartLink>
        </div>

        {featured ? (
          <div className="grid gap-6 lg:grid-cols-3">
            <article className={`card-hover overflow-hidden rounded-3xl border border-border bg-white shadow-card ${articles.length ? "lg:col-span-2" : "lg:col-span-3"}`}>
              <div className="relative h-52 bg-gradient-to-br from-teal/78 via-navy to-navy-dark">
                {featured.coverUrl ? (
                  <img src={featured.coverUrl} alt="" className="h-full w-full object-cover" />
                ) : (
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,hsl(40_68%_56%_/_0.22),transparent_42%)]" />
                )}
                <span className="absolute left-4 top-4 rounded-full bg-teal px-3 py-1 text-xs font-bold text-white">{featured.categoryLabel}</span>
              </div>
              <div className="space-y-4 p-6">
                <h3 className="max-w-[30ch] font-display text-2xl font-bold leading-snug text-navy">
                  <SmartLink href={`/berita/${featured.slug}`} className="hover:text-teal">
                    {featured.title}
                  </SmartLink>
                </h3>
                <p className="text-sm leading-relaxed text-slate-brand">{featured.excerpt}</p>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-light">
                  {featured.author ? (
                    <span className="inline-flex items-center gap-1.5">
                      <User size={12} aria-hidden />
                      {featured.author}
                    </span>
                  ) : null}
                  <span className="inline-flex items-center gap-1.5">
                    <Clock3 size={12} aria-hidden />
                    {formatDate(featured.publishedAt)}
                  </span>
                </div>
              </div>
            </article>

            {articles.length ? (
              <div className="flex flex-col gap-3.5">
                {articles.map((article) => (
                  <article key={article.slug} className="group rounded-2xl border border-border bg-ivory p-5 shadow-soft transition-all hover:border-teal/35 hover:bg-teal/6">
                    <span className="mb-2.5 inline-block rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-teal">{article.categoryLabel}</span>
                    <h3 className="text-sm font-semibold leading-snug text-navy">
                      <SmartLink href={`/berita/${article.slug}`} className="transition-colors group-hover:text-teal">
                        {article.title}
                      </SmartLink>
                    </h3>
                    <p className="mt-2 text-xs text-slate-light">{formatDate(article.publishedAt)}</p>
                  </article>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}

        {documents.length ? (
          <div id="dokumen" className="mt-8 rounded-3xl border border-border bg-ivory p-6 shadow-soft">
            <div className="mb-5 flex items-center justify-between gap-4">
              <h3 className="font-display text-2xl font-bold text-navy">Dokumen terbaru</h3>
              <SmartLink href="/dokumen" className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal hover:text-teal-light">
                Arsip Lengkap
                <ArrowRight size={13} />
              </SmartLink>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {documents.map((doc) => (
                <a
                  key={doc.id}
                  href={doc.downloadUrl}
                  className="group rounded-xl border border-border bg-white p-4 text-sm font-medium text-navy shadow-xs transition-all hover:-translate-y-0.5 hover:border-teal/35 hover:bg-teal/4"
                >
                  <span className="flex items-start gap-2">
                    <FileText size={14} className="mt-0.5 shrink-0 text-teal" aria-hidden />
                    {doc.title}
                  </span>
                  <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-teal">
                    Unduh {doc.fileType?.toUpperCase()}
                    <Download size={11} aria-hidden />
                  </span>
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
