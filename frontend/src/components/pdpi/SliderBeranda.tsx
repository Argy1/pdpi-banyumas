import { useEffect, useState, type KeyboardEvent, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { FotoLatar } from "@/components/pdpi/FotoLatar";
import { useHome, useSiteName } from "@/hooks/use-api";
import { useGeser } from "@/hooks/use-geser";
import type { Slide } from "@/lib/api";
import { cn } from "@/lib/utils";

const JEDA = 6000;

/** Di ponsel bingkainya tegak bila ada gambar khusus ponsel (atau foto bawaan); selain itu mengikuti banner lebar. */
const bingkai = (tegak: boolean) =>
  cn("relative w-full overflow-clip md:aspect-[12/5] md:max-h-[calc(100dvh-6.25rem)]", tegak ? "aspect-[4/5] max-h-[calc(100dvh-5.25rem)]" : "aspect-[12/5]");

/** Layar pertama beranda: gambar yang diatur admin, tanpa tulisan tambahan di atasnya. */
export function SliderBeranda() {
  const name = useSiteName();
  const query = useHome();
  const slides = query.data?.slides ?? [];

  return (
    <header className="di-gelap bg-malam pt-[5.25rem] text-white lg:pt-[6.25rem]">
      <h1 className="sr-only">{name}</h1>
      {query.isPending ? (
        <div className={bingkai(true)} />
      ) : slides.length ? (
        <Slider slides={slides} />
      ) : (
        // Selama admin belum mengisi slide: foto kepala halaman, atau foto bawaan.
        <div className={cn(bingkai(true), "isolate")}>
          <FotoLatar className="object-center" />
        </div>
      )}
    </header>
  );
}

function Slider({ slides }: { slides: Slide[] }) {
  const [posisi, setPosisi] = useState(0);
  const [dijeda, setDijeda] = useState(false);
  const [ditahan, setDitahan] = useState(false);
  const jumlah = slides.length;
  // Jumlah slide bisa berkurang saat data dimuat ulang.
  const indeks = posisi % jumlah;
  const banyak = jumlah > 1;
  const tegak = slides.some((slide) => slide.mobileImageUrl);
  const pindah = (arah: 1 | -1) => setPosisi((indeks + arah + jumlah) % jumlah);
  const geser = useGeser(
    () => pindah(-1),
    () => pindah(1),
  );

  // Berjalan sendiri, kecuali dijeda, sedang disentuh atau difokus, atau pengunjung mengurangi gerak.
  useEffect(() => {
    if (!banyak || dijeda || ditahan || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const waktu = window.setTimeout(() => setPosisi((indeks + 1) % jumlah), JEDA);
    return () => window.clearTimeout(waktu);
  }, [banyak, dijeda, ditahan, indeks, jumlah]);

  const tombolPanah = "absolute top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white text-malam shadow-md hover:bg-kabut md:h-12 md:w-12";

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Sorotan"
      className={bingkai(tegak)}
      onMouseEnter={() => setDitahan(true)}
      onMouseLeave={() => setDitahan(false)}
      onFocus={() => setDitahan(true)}
      onBlur={() => setDitahan(false)}
      onKeyDown={(event: KeyboardEvent) => {
        if (event.key === "ArrowLeft") pindah(-1);
        if (event.key === "ArrowRight") pindah(1);
      }}
      {...(banyak ? geser : {})}
    >
      <div className="flex h-full touch-pan-y transition-transform duration-500 ease-out motion-reduce:transition-none" style={{ transform: `translateX(-${indeks * 100}%)` }}>
        {slides.map((slide, nomor) => {
          const aktif = nomor === indeks;
          return (
            <div key={slide.id} role="group" aria-label={`${nomor + 1} dari ${jumlah}`} aria-hidden={!aktif} className="h-full w-full shrink-0">
              <Tautan href={slide.linkUrl} aktif={aktif}>
                <picture className="block h-full w-full">
                  {slide.mobileImageUrl ? <source media="(max-width: 767px)" srcSet={slide.mobileImageUrl} /> : null}
                  <img
                    src={slide.imageUrl}
                    alt={slide.title}
                    draggable={false}
                    loading={nomor === 0 ? "eager" : "lazy"}
                    className={cn(
                      "h-full w-full",
                      slide.showWhole ? "object-contain" : "object-cover",
                      // Banner lebar di bingkai tegak ponsel tampil utuh, bukan dipotong habis.
                      tegak && !slide.mobileImageUrl && "max-md:object-contain",
                    )}
                  />
                </picture>
              </Tautan>
            </div>
          );
        })}
      </div>

      {banyak ? (
        <>
          <button type="button" onClick={() => pindah(-1)} aria-label="Slide sebelumnya" className={cn(tombolPanah, "left-3 md:left-5")}>
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => pindah(1)} aria-label="Slide berikutnya" className={cn(tombolPanah, "right-3 md:right-5")}>
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-white px-2 py-1 text-malam shadow-md">
            {slides.map((slide, nomor) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setPosisi(nomor)}
                aria-label={`Lihat slide ${nomor + 1}`}
                aria-current={nomor === indeks}
                className="grid h-6 w-5 place-items-center"
              >
                <span className={cn("h-2.5 rounded-full transition-all", nomor === indeks ? "w-4 bg-senja" : "w-2.5 bg-redup/58")} />
              </button>
            ))}
            <button type="button" onClick={() => setDijeda(!dijeda)} aria-label={dijeda ? "Jalankan slide" : "Jeda slide"} className="ml-1 grid h-6 w-6 place-items-center">
              {dijeda ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
            </button>
          </div>
        </>
      ) : null}
    </section>
  );
}

/** Membungkus gambar dengan tautan bila diisi; slide yang tidak tampil tidak bisa difokus. */
function Tautan({ href, aktif, children }: { href: string | null; aktif: boolean; children: ReactNode }) {
  if (!href) return <>{children}</>;

  const sifat = { className: "block h-full w-full focus-visible:-outline-offset-4", tabIndex: aktif ? 0 : -1 };

  return href.startsWith("/") ? (
    <Link to={href} {...sifat}>
      {children}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer" {...sifat}>
      {children}
    </a>
  );
}
