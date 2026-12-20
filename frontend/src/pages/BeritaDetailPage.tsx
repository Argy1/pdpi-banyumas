import { ArrowLeft } from "lucide-react";
import { useParams } from "react-router-dom";
import { PageShell, RuangMenu } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { ErrorState, LoadingState } from "@/components/pdpi/DataState";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { BeritaLainnya } from "@/components/pdpi/Lainnya";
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
              title: news.title,
              description: [news.categoryLabel, news.author, formatDate(news.publishedAt)].filter(Boolean).join(" · "),
              breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Berita", href: "/berita" }, { label: news.categoryLabel }],
            }}
          />
          <article className="wadah py-10 lg:py-14">
            {news.coverUrl ? <img src={news.coverUrl} alt="" className="mb-8 max-h-[32rem] w-full rounded-3xl object-cover" /> : null}
            {/* HTML sudah dibersihkan di server (HtmlCleaner). */}
            <div className="article-body" dangerouslySetInnerHTML={{ __html: news.bodyHtml }} />
            <SmartLink href="/berita" className="tombol tombol-garis mt-10">
              <ArrowLeft size={17} aria-hidden />
              Kembali ke berita
            </SmartLink>
          </article>
          <BeritaLainnya kecuali={news.slug} />
        </>
      ) : (
        <>
          <RuangMenu />
          <div className="wadah py-16">
            {query.isError ? <ErrorState onRetry={() => query.refetch()} /> : <LoadingState label="Memuat berita…" />}
          </div>
        </>
      )}
    </PageShell>
  );
}
