import { ArrowLeft } from "lucide-react";
import { useParams } from "react-router-dom";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { ErrorState, LoadingState } from "@/components/pdpi/DataState";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { useNewsItem } from "@/hooks/use-api";
import { ApiError } from "@/lib/api";
import { formatDate } from "@/lib/format";
import NotFound from "./NotFound";

export default function BeritaDetailPage() {
  const { slug = "" } = useParams();
  const query = useNewsItem(slug);
  const news = query.data;

  if (query.error instanceof ApiError && query.error.status === 404) return <NotFound />;

  return (
    <PageShell title={news?.title ?? "Berita"} description={news?.excerpt}>
      {news ? (
        <>
          <PageHero
            config={{
              label: news.categoryLabel,
              title: news.title,
              description: [news.author, formatDate(news.publishedAt)].filter(Boolean).join(" · "),
              breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Berita", href: "/berita" }, { label: news.categoryLabel }],
            }}
          />
          <article className="bg-white px-5 py-12 sm:px-8">
            <div className="mx-auto max-w-3xl">
              {news.coverUrl ? <img src={news.coverUrl} alt="" className="mb-8 w-full rounded-3xl object-cover shadow-soft" /> : null}
              {/* HTML sudah dibersihkan di server (HtmlCleaner). */}
              <div className="article-body" dangerouslySetInnerHTML={{ __html: news.bodyHtml }} />
              <SmartLink href="/berita" className="mt-10 inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-navy hover:border-teal/35 hover:text-teal">
                <ArrowLeft size={15} aria-hidden />
                Kembali ke Berita
              </SmartLink>
            </div>
          </article>
        </>
      ) : (
        <div className="mx-auto max-w-3xl px-5 py-24">
          {query.isError ? <ErrorState onRetry={() => query.refetch()} /> : <LoadingState label="Memuat berita…" />}
        </div>
      )}
    </PageShell>
  );
}
