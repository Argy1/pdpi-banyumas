import { Link } from "react-router-dom";
import { Sampul } from "@/components/pdpi/Motif";
import { useHome } from "@/hooks/use-api";
import { formatDate } from "@/lib/format";

export function NewsSection() {
  const news = useHome().data?.news ?? [];

  if (!news.length) return null;

  const [utama, ...lainnya] = news;

  return (
    <section id="berita" className="wadah py-12 lg:py-16">
      <h2 className="text-[2rem] lg:text-[2.5rem]">Kabar cabang</h2>
      <div className={`mt-6 grid gap-9 ${lainnya.length ? "xl:grid-cols-[1.25fr_1fr]" : ""}`}>
        <article>
          <Sampul src={utama.coverUrl} className="aspect-[2/1] w-full rounded-3xl" />
          <h3 className="mt-4 max-w-[22em] text-[1.75rem]">
            <Link to={`/berita/${utama.slug}`} className="hover:text-wedelan hover:underline">
              {utama.title}
            </Link>
          </h3>
          <p className="mt-2 max-w-[62ch] text-redup">{utama.excerpt}</p>
          <p className="mt-2 text-sm text-redup">{[utama.categoryLabel, formatDate(utama.publishedAt)].filter(Boolean).join(" · ")}</p>
        </article>

        {lainnya.length ? (
          <ul>
            {lainnya.map((berita) => (
              <li key={berita.slug} className="border-b-2 border-garis py-4 first:pt-0">
                <h3 className="text-[1.3rem]">
                  <Link to={`/berita/${berita.slug}`} className="hover:text-wedelan hover:underline">
                    {berita.title}
                  </Link>
                </h3>
                <p className="mt-1.5 text-sm text-redup">{formatDate(berita.publishedAt)}</p>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <Link to="/berita" className="tautan mt-6 inline-block">
        Semua berita
      </Link>
    </section>
  );
}
