import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { PanggungFoto } from "@/components/pdpi/PanggungFoto";
import { Dialog, DialogClose, DialogDescription, DialogOverlay, DialogPortal, DialogTitle } from "@/components/ui/dialog";
import { useSettings, useSiteName } from "@/hooks/use-api";
import { useGeser } from "@/hooks/use-geser";
import type { Popup, Settings } from "@/lib/api";
import { paragraphs } from "@/lib/format";
import { cn } from "@/lib/utils";

/** Benar setelah gambar selesai dimuat (atau gagal), supaya popup tidak muncul setengah jadi. */
function useGambarSiap(src: string | null) {
  const [dimuat, setDimuat] = useState<string | null>(null);

  useEffect(() => {
    if (!src) return;
    const gambar = new Image();
    const selesai = () => setDimuat(src);
    gambar.onload = selesai;
    gambar.onerror = selesai;
    gambar.src = src;
    return () => {
      gambar.onload = null;
      gambar.onerror = null;
    };
  }, [src]);

  return !src || dimuat === src;
}

/**
 * Popup yang muncul sekali setiap web dibuka atau dimuat ulang. Semuanya diatur di satu menu Popup:
 * sambutan ketua (teks kiri, foto kanan) dan pengumuman bergambar, sesuai urutan di admin. Bisa digeser.
 */
export function PopupSambutan() {
  const [ditutup, setDitutup] = useState(false);
  const [halaman, setHalaman] = useState(0);
  const siteName = useSiteName();
  const settings = useSettings().data;
  const { pathname } = useLocation();
  const kotak = useRef<HTMLDivElement>(null);
  const gulir = useRef<HTMLDivElement>(null);

  const chairman = settings?.chairman;
  const daftar = settings?.popups ?? [];
  const jumlah = daftar.length;
  const adaSambutan = daftar.some((popup) => popup.layout === "sambutan");
  // Foto ketua dipakai halaman sambutan; kotak melebar bila ada.
  const foto = adaSambutan ? (chairman?.photoUrl ?? null) : null;
  const awal = daftar[0];
  const siap = useGambarSiap(!awal ? null : awal.layout === "sambutan" ? foto : awal.imageUrl);

  const indeks = jumlah ? halaman % jumlah : 0;
  const pindah = (arah: 1 | -1) => {
    setHalaman((indeks + arah + jumlah) % jumlah);
    if (gulir.current) gulir.current.scrollTop = 0;
  };
  const geser = useGeser(
    () => pindah(-1),
    () => pindah(1),
  );

  if (!chairman || !jumlah || !siap || ditutup) return null;

  const tutup = () => setDitutup(true);
  const banyak = jumlah > 1;
  const popupAktif = daftar[indeks];
  // Tanpa teks di halaman yang tampil, tidak ada keterangan yang bisa dirujuk kotak dialog.
  const adaKeterangan = popupAktif ? popupAktif.layout === "sambutan" || Boolean(popupAktif.text) : true;

  /** Semua halaman ditumpuk di satu sel supaya tinggi kotak tidak berubah-ubah saat digeser. */
  const letak = (nomor: number) => ({
    className: cn("min-w-0 transition-[transform,visibility] duration-300 ease-out [grid-area:1/1] motion-reduce:transition-none", nomor !== indeks && "invisible"),
    style: { transform: `translateX(${(nomor - indeks) * 100}%)` },
    "aria-hidden": nomor !== indeks,
  });

  return (
    <Dialog open onOpenChange={(terbuka) => !terbuka && tutup()}>
      <DialogPortal>
        <DialogOverlay className="bg-malam/58 motion-reduce:animate-none" />
        <DialogPrimitive.Content
          ref={kotak}
          tabIndex={-1}
          {...(adaKeterangan ? {} : { "aria-describedby": undefined })}
          // Fokus ke kotaknya, bukan ke tombol tutup: pembaca layar membacakan judulnya lebih dulu.
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            kotak.current?.focus();
          }}
          onCloseAutoFocus={(event) => event.preventDefault()}
          onKeyDown={(event: KeyboardEvent) => {
            if (!banyak) return;
            if (event.key === "ArrowLeft") pindah(-1);
            if (event.key === "ArrowRight") pindah(1);
          }}
          className={cn(
            "fixed inset-0 z-50 m-auto flex h-fit max-h-[calc(100dvh-1.5rem)] w-[calc(100%-2rem)] flex-col overflow-hidden rounded-3xl bg-dasar text-malam shadow-2xl focus-visible:outline-none",
            "duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-bottom-4 motion-reduce:animate-none",
            foto ? "max-w-[20.5rem] md:max-w-[46rem]" : adaSambutan && jumlah === 1 ? "max-w-[26rem]" : "max-w-[20.5rem] md:max-w-[34rem]",
          )}
        >
          {/* Hanya isinya yang digulir, supaya tombol tutup dan geser tetap di tempat di layar pendek. */}
          <div ref={gulir} className="min-h-0 overflow-y-auto" {...(banyak ? geser : {})}>
            <div className="grid grid-cols-[minmax(0,1fr)] overflow-x-clip">
              {daftar.map((popup, nomor) => (
                <div key={popup.id} {...letak(nomor)}>
                  {popup.layout === "sambutan" ? (
                    <Sambutan popup={popup} chairman={chairman} foto={foto} siteName={siteName} aktif={indeks === nomor} pathname={pathname} tutup={tutup} />
                  ) : (
                    <Pengumuman popup={popup} aktif={indeks === nomor} tutup={tutup} />
                  )}
                </div>
              ))}
            </div>
          </div>

          {banyak ? (
            <nav aria-label="Geser popup" className="flex shrink-0 items-center justify-between gap-3 border-t border-garis px-3 py-2">
              <button type="button" onClick={() => pindah(-1)} aria-label="Popup sebelumnya" className="grid h-10 w-10 place-items-center rounded-full bg-kabut hover:bg-garis">
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <div className="flex items-center">
                {Array.from({ length: jumlah }, (_, nomor) => (
                  <button
                    key={nomor}
                    type="button"
                    onClick={() => setHalaman(nomor)}
                    aria-label={`Lihat popup ${nomor + 1}`}
                    aria-current={nomor === indeks}
                    className="grid h-8 w-6 place-items-center"
                  >
                    <span className={cn("h-2.5 rounded-full transition-all", nomor === indeks ? "w-5 bg-senja" : "w-2.5 bg-redup/38")} />
                  </button>
                ))}
                <p aria-live="polite" className="sr-only">
                  Halaman {indeks + 1} dari {jumlah}
                </p>
              </div>
              <button type="button" onClick={() => pindah(1)} aria-label="Popup berikutnya" className="grid h-10 w-10 place-items-center rounded-full bg-senja hover:bg-senja-muda">
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </nav>
          ) : null}

          {/* Terakhir di urutan fokus, tetapi tampil di sudut kanan atas. */}
          <DialogClose className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-kabut text-malam shadow-sm transition-colors hover:bg-garis md:right-4 md:top-4">
            <X className="h-5 w-5" aria-hidden="true" />
            <span className="sr-only">Tutup</span>
          </DialogClose>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}

type SambutanProps = {
  popup: Popup;
  chairman: Settings["chairman"];
  foto: string | null;
  siteName: string;
  aktif: boolean;
  pathname: string;
  tutup: () => void;
};

/** Teks di kiri, potret di kanan. Di ponsel potret mengecil di samping judul. */
function Sambutan({ popup, chairman, foto, siteName, aktif, pathname, tutup }: SambutanProps) {
  const isi = paragraphs(popup.text);
  const diBeranda = pathname === "/" || pathname === "/beranda";
  const Judul = aktif ? DialogTitle : "p";

  const kelasKeterangan = cn(
    "max-w-[46ch] space-y-2 text-[0.9rem] leading-relaxed text-malam md:mt-4 md:text-[0.98rem]",
    foto ? "col-span-2 row-start-3" : "mt-2.5",
  );
  const paragraf = (
    <div className={kelasKeterangan}>
      {isi.map((text, index) => (
        <p key={index}>{text}</p>
      ))}
    </div>
  );

  return (
    <div className={cn("h-full", foto ? "grid grid-cols-[minmax(0,1fr)_5.5rem] content-start gap-x-3.5 gap-y-3 p-5 pt-16 md:grid-cols-[minmax(0,1fr)_17rem] md:content-stretch md:gap-0 md:p-0" : "p-5 md:p-8")}>
      {foto ? (
        <PanggungFoto
          src={foto}
          alt={chairman.name ? `Foto ${chairman.name}` : "Foto ketua cabang"}
          className="col-start-2 row-span-2 row-start-1 min-h-[8.5rem] rounded-2xl md:row-span-1 md:min-h-[26rem] md:rounded-none"
        />
      ) : null}
      <div className={foto ? "contents md:col-start-1 md:row-start-1 md:flex md:flex-col md:justify-center md:p-8" : "flex flex-col"}>
        <Judul
          className={cn(
            "text-balance font-judul font-extrabold leading-tight tracking-tight",
            foto ? "col-start-1 row-start-1 self-end text-[1.05rem] md:self-auto md:text-[1.6rem]" : "pr-9 text-xl md:text-[1.6rem]",
          )}
        >
          {popup.title || `Selamat datang di ${siteName}`}
        </Judul>
        {/* Hanya halaman yang tampil yang menjadi keterangan dialog. */}
        {aktif ? (
          <DialogDescription asChild className={kelasKeterangan}>
            {paragraf}
          </DialogDescription>
        ) : (
          paragraf
        )}
        <div className={foto ? "col-start-1 row-start-2 self-start md:mt-5 md:self-auto md:border-t md:border-garis md:pt-4" : "mt-3.5 border-t border-garis pt-3 md:mt-5 md:pt-4"}>
          {chairman.name ? <p className="font-judul text-[0.88rem] font-extrabold leading-snug md:text-[0.98rem]">{chairman.name}</p> : null}
          <p className="mt-0.5 text-[0.8rem] leading-snug text-redup md:text-[0.85rem]">Ketua {siteName}</p>
        </div>
        <div className={cn("flex flex-col items-center gap-2.5 md:mt-5 md:flex-row md:flex-wrap md:gap-x-5 md:gap-y-3", foto ? "col-span-2 row-start-4" : "mt-4")}>
          <DialogClose className="tombol tombol-senja w-full whitespace-nowrap md:w-auto">{diBeranda ? "Masuk ke beranda" : "Lanjutkan"}</DialogClose>
          {chairman.greeting ? (
            <Link to="/#tentang" onClick={tutup} className="tautan whitespace-nowrap text-[0.95rem]">
              Baca sambutan lengkap <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/** Pengumuman: gambar utuh di atas, lalu judul, teks, dan tombol bila diisi. */
function Pengumuman({ popup, aktif, tutup }: { popup: Popup; aktif: boolean; tutup: () => void }) {
  const Judul = aktif ? DialogTitle : "p";
  const adaTulisan = Boolean(popup.title || popup.text || popup.buttonUrl);
  const tombol = "tombol tombol-senja mt-4 w-full md:w-auto";

  return (
    <div className="flex h-full flex-col">
      {popup.title ? null : <Judul className="sr-only">Pengumuman</Judul>}
      <div className="flex flex-1 items-center justify-center bg-kabut">
        {popup.imageUrl ? <img src={popup.imageUrl} alt={popup.title ?? "Gambar pengumuman"} className="max-h-[44dvh] w-full object-contain md:max-h-[60dvh]" /> : null}
      </div>
      {adaTulisan ? (
        <div className="p-5 md:p-7">
          {popup.title ? <Judul className="text-balance font-judul text-[1.15rem] font-extrabold leading-tight tracking-tight md:text-[1.45rem]">{popup.title}</Judul> : null}
          {popup.text ? (
            aktif ? (
              <DialogDescription className="mt-2 whitespace-pre-line text-[0.92rem] leading-relaxed text-malam md:text-[0.98rem]">{popup.text}</DialogDescription>
            ) : (
              <p className="mt-2 whitespace-pre-line text-[0.92rem] leading-relaxed text-malam md:text-[0.98rem]">{popup.text}</p>
            )
          ) : null}
          {popup.buttonUrl && popup.buttonLabel ? (
            popup.buttonUrl.startsWith("/") ? (
              <Link to={popup.buttonUrl} onClick={tutup} className={tombol}>
                {popup.buttonLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            ) : (
              <a href={popup.buttonUrl} target="_blank" rel="noopener noreferrer" className={tombol}>
                {popup.buttonLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
