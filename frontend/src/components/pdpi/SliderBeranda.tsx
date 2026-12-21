import { useEffect, useState, type CSSProperties, type KeyboardEvent } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { FotoLatar } from "@/components/pdpi/FotoLatar";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { useHome, useSiteName } from "@/hooks/use-api";
import { useGeser } from "@/hooks/use-geser";
import type { Slide } from "@/lib/api";
import { eventPlace, formatDate, formatSchedule } from "@/lib/format";
import { cn } from "@/lib/utils";

const JEDA = 6000;

/** Bingkai foto pengganti selama belum ada slide. */
const bingkaiFoto = "relative w-full overflow-clip aspect-[4/5] max-h-[calc(100dvh-5.25rem)] md:aspect-[12/5] md:max-h-[calc(100dvh-6.25rem)]";

/** Di ponsel bingkainya tinggi supaya gambar dan tulisan di bawahnya sama-sama muat. */
const bingkaiSlide = "relative w-full overflow-clip h-[min(35rem,calc(100dvh-5.25rem))] md:h-auto md:aspect-[12/5] md:max-h-[calc(100dvh-6.25rem)]";

/** Layar pertama beranda: agenda dan berita yang dipilih admin; menekannya membuka halamannya. */
export function SliderBeranda() {
  const name = useSiteName();
  const query = useHome();
  // Web terbit lebih dulu daripada backend; slide bentuk lama dilewati supaya halaman tidak rusak.
  const slides = (query.data?.slides ?? []).filter((slide) => slide.kind === "agenda" || slide.kind === "berita");

  return (
    <header className="di-gelap bg-malam pt-[5.25rem] text-white lg:pt-[6.25rem]">
      <h1 className="sr-only">{name}</h1>
      {query.isPending ? (
        <div className={bingkaiFoto} />
      ) : slides.length ? (
        <Slider slides={slides} />
      ) : (
        // Selama admin belum mengisi slide: foto kepala halaman, atau foto bawaan.
        <div className={cn(bingkaiFoto, "isolate")}>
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
      className={bingkaiSlide}
      onKeyDown={(event: KeyboardEvent) => {
        if (event.key === "ArrowLeft") pindah(-1);
        if (event.key === "ArrowRight") pindah(1);
      }}
      {...(banyak ? geser : {})}
    >
      {/* Semua slide ditumpuk di satu sel dan bergantian memudar. */}
      <div className="grid h-full touch-pan-y grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)]">
        {slides.map((slide, nomor) => (
          <Kartu key={slide.id} slide={slide} nomor={nomor} jumlah={jumlah} aktif={nomor === indeks} />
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

type KartuProps = { slide: Slide; nomor: number; jumlah: number; aktif: boolean };

/** Keterangan di bawah judul: waktu dan tempat agenda, atau kategori dan tanggal berita. */
function rincian(slide: Slide): { utama: string; tambahan: string } {
  if (slide.kind === "berita") {
    return { utama: [slide.news.categoryLabel, formatDate(slide.news.publishedAt)].filter(Boolean).join(" · "), tambahan: "" };
  }

  const acara = slide.event;

  return {
    utama: `${formatSchedule(acara.startsAt, acara.endsAt)} · ${eventPlace(acara)}`,
    tambahan: [
      acara.formatLabel,
      acara.skp ? `${acara.skp.toLocaleString("id-ID")} SKP` : null,
      acara.quota ? `Kuota ${acara.quota.toLocaleString("id-ID")} peserta` : null,
    ]
      .filter(Boolean)
      .join(" · "),
  };
}

/**
 * Dua susunan. Foto kegiatan memenuhi bingkai dengan tulisan di atasnya. Poster (dan foto
 * mendatar di ponsel) tampil utuh: di layar lebar bersebelahan dengan tulisan, di ponsel di atasnya,
 * dengan salinan gambar yang diburamkan sebagai latar supaya tidak ada bidang kosong.
 */
function Kartu({ slide, nomor, jumlah, aktif }: KartuProps) {
  const utuh = slide.showWhole;
  const utuhDiPonsel = utuh || !slide.mobileImageUrl;
  const tulisJudul = slide.showTitle;
  const daftar = slide.kind === "agenda" ? slide.event.registrationUrl : null;
  const adaTulisan = tulisJudul || daftar !== null;
  const teks = rincian(slide);
  const gambarPonsel = slide.mobileImageUrl ?? slide.imageUrl;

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
      {utuhDiPonsel ? (
        <picture aria-hidden="true">
          {slide.mobileImageUrl ? <source media="(max-width: 767px)" srcSet={slide.mobileImageUrl} /> : null}
          <img src={slide.imageUrl} alt="" loading="lazy" className={cn("absolute inset-0 h-full w-full scale-125 object-cover opacity-40 blur-2xl", !utuh && "md:hidden")} />
        </picture>
      ) : null}

      <div className={cn("flex h-full flex-col", utuh && "md:wadah md:flex-row-reverse md:items-stretch md:gap-8")}>
        <div
          className={cn(
            utuhDiPonsel ? "relative mx-4 mt-4 min-h-0 flex-1" : "absolute inset-0",
            utuh ? "md:mx-0 md:mb-16 md:mt-6 md:flex-[5]" : "md:absolute md:inset-0 md:m-0",
          )}
        >
          {/* Bila ada tulisan, tombolnya yang dijangkau papan ketik; gambar tetap bisa diklik atau disentuh. */}
          <SmartLink href={slide.url} aria-label={slide.title} tabIndex={aktif && !tulisJudul ? 0 : -1} className="absolute inset-0 block focus-visible:-outline-offset-4">
            <picture className="block h-full w-full">
              {slide.mobileImageUrl ? <source media="(max-width: 767px)" srcSet={gambarPonsel} /> : null}
              <img
                src={slide.imageUrl}
                // Bila judulnya ditulis, pembaca layar cukup membaca tulisan itu.
                alt={tulisJudul ? "" : slide.title}
                draggable={false}
                loading={nomor === 0 ? "eager" : "lazy"}
                className={cn(
                  "h-full w-full",
                  utuhDiPonsel ? "object-contain drop-shadow-2xl" : "object-cover",
                  utuh ? "md:object-contain" : "md:object-cover md:drop-shadow-none",
                  // Foto yang memenuhi bingkai membesar sangat pelan; poster tidak digerakkan supaya tidak terpotong.
                  !utuh &&
                    (aktif ? "md:scale-[1.07] md:transition-transform md:duration-[9000ms] md:ease-out" : "md:scale-100 md:transition-transform md:delay-700 md:duration-0") +
                      " motion-reduce:md:scale-100 motion-reduce:md:transition-none",
                )}
              />
            </picture>
          </SmartLink>
        </div>

        {adaTulisan ? (
          <div
            className={cn(
              "pointer-events-none px-5 pb-16 sm:px-8",
              utuhDiPonsel ? "relative pt-3" : "relative mt-auto bg-gradient-to-t from-malam/90 via-malam/50 to-transparent pt-24",
              utuh
                ? "md:flex md:flex-[6] md:flex-col md:justify-center md:px-0 md:pb-12 md:pt-6"
                : "md:absolute md:inset-x-0 md:bottom-0 md:mt-0 md:bg-gradient-to-t md:from-malam/90 md:via-malam/50 md:to-transparent md:px-0 md:pb-[4.5rem] md:pt-40",
            )}
          >
            <div className={cn(!utuh && "md:wadah")}>
              <div className={cn(!utuh && "md:max-w-[44rem]")}>
                {tulisJudul ? (
                  <>
                    <p className="teks-naik line-clamp-3 text-balance md:line-clamp-4 font-judul text-[1.4rem] font-extrabold leading-[1.15] tracking-tight text-white [--urut:0] [text-shadow:0_1px_14px_hsl(var(--malam)/0.5)] md:text-[1.75rem] lg:text-[2.25rem]">
                      {slide.title}
                    </p>
                    <p className="teks-naik mt-1.5 text-[0.9rem] leading-snug text-white/90 [--urut:1] md:mt-3 md:text-[1.05rem]">
                      {teks.utama}
                      {teks.tambahan ? <span className="hidden md:block">{teks.tambahan}</span> : null}
                    </p>
                  </>
                ) : null}
                <div className="teks-naik mt-3 flex flex-wrap gap-2.5 [--urut:2] md:mt-5">
                  {daftar ? (
                    <Tombol href={daftar} aktif={aktif} rupa="tombol-senja">
                      Daftar Sekarang
                    </Tombol>
                  ) : null}
                  {tulisJudul ? (
                    <Tombol href={slide.url} aktif={aktif} rupa={daftar ? "tombol-terang" : "tombol-senja"}>
                      {slide.kind === "agenda" ? "Lihat rincian" : "Baca berita"}
                    </Tombol>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        ) : (
          // Ruang untuk kendali slider di ponsel, supaya tidak menimpa gambar.
          <div className="h-14 md:hidden" />
        )}
      </div>
    </div>
  );
}

/** Tombol di atas tulisan; bagian lain lapisan tulisan membiarkan klik tembus ke gambar. */
function Tombol({ href, aktif, rupa, children }: { href: string; aktif: boolean; rupa: string; children: string }) {
  return (
    <SmartLink href={href} tabIndex={aktif ? 0 : -1} className={cn("tombol pointer-events-auto min-h-[2.75rem] px-4 text-[0.88rem] md:px-5 md:text-[0.95rem]", rupa)}>
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </SmartLink>
  );
}
