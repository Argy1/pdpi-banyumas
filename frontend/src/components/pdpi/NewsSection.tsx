import { Link } from "react-router-dom";
import { Sampul } from "@/components/pdpi/Gambar";
import { JudulBagian } from "@/components/pdpi/JudulBagian";
import { useHome } from "@/hooks/use-api";
import { formatDate } from "@/lib/format";

const susunan = ["", "", "md:grid-cols-2", "md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]"];

export function NewsSection() {
  const news = (useHome().data?.news ?? []).slice(0, 3);

  if (!news.length) return null;

  return (
    <section id="berita" className="wadah py-14 lg:py-20">
      <JudulBagian judul="Berita cabang" ke="/berita" label="Semua berita" />
      <div className={`mt-7 grid gap-8 lg:gap-6 ${susunan[news.length]}`}>
        {news.map((berita) => (
          <article key={berita.slug}>
            <Sampul src={berita.coverUrl} className={`w-full rounded-2xl ${news.length === 1 ? "aspect-[2/1]" : "aspect-[3/2] lg:aspect-auto lg:h-64"}`} />
            <p className="mt-4 text-sm text-redup">{[berita.categoryLabel, formatDate(berita.publishedAt)].filter(Boolean).join(" · ")}</p>
            <h3 className="mt-1.5 text-[1.35rem]">
              <Link to={`/berita/${berita.slug}`} className="hover:text-senja-tua hover:underline">
                {berita.title}
              </Link>
            </h3>
          </article>
        ))}
      </div>
    </section>
  );
}
