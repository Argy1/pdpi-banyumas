import { useEffect, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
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

/** Layar pertama beranda: gambar yang diatur admin, dengan judulnya di atas gambar. */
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

  // Berjalan sendiri sampai pengunjung menekan jeda; pindah slide (juga lewat tombol) mengulang hitungan.
  // Tanpa gerak geser, hanya pudar, jadi tetap jalan bagi yang mematikan animasi di perangkatnya.
  useEffect(() => {
    if (!banyak || dijeda) return;
    const waktu = window.setTimeout(() => setPosisi((indeks + 1) % jumlah), JEDA);
    return () => window.clearTimeout(waktu);
  }, [banyak, dijeda, indeks, jumlah]);

  const tombolPanah = "grid h-7 w-7 place-items-center rounded-full hover:bg-kabut";

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Sorotan"
      className={bingkai(tegak)}
      onKeyDown={(event: KeyboardEvent) => {
        if (event.key === "ArrowLeft") pindah(-1);
        if (event.key === "ArrowRight") pindah(1);
      }}
      {...(banyak ? geser : {})}
    >
      {/* Semua slide ditumpuk di satu sel dan bergantian memudar. */}
      <div className="grid h-full touch-pan-y grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)]">
        {slides.map((slide, nomor) => (
          <Kartu key={slide.id} slide={slide} nomor={nomor} jumlah={jumlah} aktif={nomor === indeks} tegak={tegak} />
        ))}
      </div>

      {banyak ? (
        <>
          {/* Semua kendali di satu kapsul di kanan bawah, jauh dari tulisan di kiri. */}
          <div className="absolute bottom-3 right-3 flex items-center gap-0.5 rounded-full bg-white px-1.5 py-1 text-malam shadow-md md:bottom-5 md:right-5">
            <button type="button" onClick={() => pindah(-1)} aria-label="Slide sebelumnya" className={tombolPanah}>
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            {slides.map((slide, nomor) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setPosisi(nomor)}
                aria-label={`Lihat slide ${nomor + 1}`}
                aria-current={nomor === indeks}
                className="grid h-6 place-items-center px-0.5"
              >
                {nomor === indeks ? (
                  <span className="relative block h-2.5 w-8 overflow-clip rounded-full bg-redup/38">
                    {/* Dipasang ulang tiap pindah atau jeda, supaya isinya sejalan dengan hitungan waktu. */}
                    <span
                      key={`${indeks}-${dijeda}`}
                      className={cn("garis-isi absolute inset-0 rounded-full bg-senja", dijeda && "[animation-play-state:paused]")}
                      style={{ "--jeda": `${JEDA}ms` } as CSSProperties}
                    />
                  </span>
                ) : (
                  <span className="block h-2.5 w-2.5 rounded-full bg-redup/58" />
                )}
              </button>
            ))}
            <button type="button" onClick={() => pindah(1)} aria-label="Slide berikutnya" className={tombolPanah}>
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => setDijeda(!dijeda)} aria-label={dijeda ? "Jalankan slide" : "Jeda slide"} className={cn(tombolPanah, "ml-0.5 border-l border-garis rounded-none pl-0.5")}>
              {dijeda ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
            </button>
          </div>
        </>
      ) : null}
    </section>
  );
}

type KartuProps = { slide: Slide; nomor: number; jumlah: number; aktif: boolean; tegak: boolean };

function Kartu({ slide, nomor, jumlah, aktif, tegak }: KartuProps) {
  // Judul dan teks pendamping hanya bila admin tidak mematikannya; tombol hanya bila ada tautannya.
  const tulisJudul = slide.showTitle !== false && Boolean(slide.title);
  const tulisPendamping = slide.showTitle !== false && Boolean(slide.subtitle);
  const tombol = slide.linkUrl && slide.buttonLabel ? slide.buttonLabel : null;
  const adaTulisan = tulisJudul || tombol !== null;

  return (
    <div
      role="group"
      aria-label={`${nomor + 1} dari ${jumlah}`}
      aria-hidden={!aktif}
      data-aktif={aktif}
      className={cn(
        "relative h-full min-h-0 min-w-0 overflow-clip [grid-area:1/1] transition-[opacity,visibility] duration-700 ease-in-out motion-reduce:duration-500",
        aktif ? "visible opacity-100" : "invisible opacity-0",
      )}
    >
      <Tautan href={slide.linkUrl} label={slide.title} bisaDifokus={aktif && tombol === null}>
        <picture className="block h-full w-full">
          {slide.mobileImageUrl ? <source media="(max-width: 767px)" srcSet={slide.mobileImageUrl} /> : null}
          <img
            src={slide.imageUrl}
            // Bila judulnya ditulis di atas gambar, pembaca layar cukup membaca tulisan itu.
            alt={tulisJudul ? "" : slide.title}
            draggable={false}
            loading={nomor === 0 ? "eager" : "lazy"}
            className={cn(
              "h-full w-full",
              slide.showWhole ? "object-contain" : "object-cover",
              // Gambar yang tampil membesar sangat pelan; slide lain kembali sesudah memudar habis.
              // Poster yang ditampilkan utuh tidak digerakkan supaya tidak terpotong.
              !slide.showWhole &&
                (aktif ? "scale-[1.07] transition-transform duration-[9000ms] ease-out" : "scale-100 transition-transform delay-700 duration-0") +
                  " motion-reduce:scale-100 motion-reduce:transition-none",
              // Banner lebar di bingkai tegak ponsel tampil utuh, bukan dipotong habis.
              tegak && !slide.mobileImageUrl && "max-md:object-contain",
            )}
          />
        </picture>
      </Tautan>

      {adaTulisan ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-malam/90 via-malam/50 to-transparent pb-16 pt-24 md:pb-[4.5rem] md:pt-40">
          <div className="wadah">
            <div className="max-w-[34rem] md:max-w-[44rem]">
              {tulisJudul ? (
                <p className="teks-naik text-balance font-judul text-[1.65rem] font-extrabold leading-[1.12] tracking-tight text-white [--urut:0] [text-shadow:0_1px_14px_hsl(var(--malam)/0.5)] md:text-[2.6rem]">
                  {slide.title}
                </p>
              ) : null}
              {tulisPendamping ? (
                <p className="teks-naik mt-2 max-w-[44ch] text-[0.98rem] leading-snug text-white/90 [--urut:1] md:mt-3 md:text-[1.15rem]">{slide.subtitle}</p>
              ) : null}
              {tombol ? <Tombol href={slide.linkUrl!} aktif={aktif} label={tombol} urutan={tulisPendamping ? 2 : tulisJudul ? 1 : 0} /> : null}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/** Tombol di atas tulisan; bagian lain lapisan tulisan membiarkan klik tembus ke gambar. */
function Tombol({ href, aktif, label, urutan }: { href: string; aktif: boolean; label: string; urutan: number }) {
  const sifat = {
    className: "teks-naik tombol tombol-senja pointer-events-auto mt-4 md:mt-5",
    style: { "--urut": urutan } as CSSProperties,
    tabIndex: aktif ? 0 : -1,
  };
  const isi = (
    <>
      {label}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </>
  );

  return href.startsWith("/") ? (
    <Link to={href} {...sifat}>
      {isi}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer" {...sifat}>
      {isi}
    </a>
  );
}

/** Membungkus gambar dengan tautan bila diisi; slide yang tidak tampil tidak bisa difokus. */
function Tautan({ href, label, bisaDifokus, children }: { href: string | null; label: string; bisaDifokus: boolean; children: ReactNode }) {
  if (!href) return <>{children}</>;

  // Bila ada tombol, tombolnya yang dijangkau papan ketik; gambar tetap bisa diklik atau disentuh.
  const sifat = { className: "block h-full w-full focus-visible:-outline-offset-4", tabIndex: bisaDifokus ? 0 : -1, "aria-label": label };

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
