import { useEffect, useRef, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowRight, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { PanggungFoto } from "@/components/pdpi/PanggungFoto";
import { Dialog, DialogClose, DialogDescription, DialogOverlay, DialogPortal, DialogTitle } from "@/components/ui/dialog";
import { useSettings, useSiteName } from "@/hooks/use-api";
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
 * Sambutan ketua yang muncul sekali setiap web dibuka atau dimuat ulang.
 * Hanya tampil bila teks popup diisi dan popupnya dinyalakan di admin.
 */
export function PopupSambutan() {
  const [ditutup, setDitutup] = useState(false);
  const siteName = useSiteName();
  const chairman = useSettings().data?.chairman;
  const { pathname } = useLocation();
  const kotak = useRef<HTMLDivElement>(null);
  const isi = paragraphs(chairman?.popupText);
  const foto = isi.length ? (chairman?.photoUrl ?? null) : null;
  const siap = useGambarSiap(foto);

  if (!chairman || !isi.length || !siap || ditutup) return null;

  const diBeranda = pathname === "/" || pathname === "/beranda";
  const tutup = () => setDitutup(true);

  return (
    <Dialog open onOpenChange={(terbuka) => !terbuka && tutup()}>
      <DialogPortal>
        <DialogOverlay className="bg-malam/58 motion-reduce:animate-none" />
        <DialogPrimitive.Content
          ref={kotak}
          tabIndex={-1}
          // Fokus ke kotaknya, bukan ke tombol tutup: pembaca layar membacakan judulnya lebih dulu.
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            kotak.current?.focus();
          }}
          onCloseAutoFocus={(event) => event.preventDefault()}
          className={cn(
            "fixed inset-0 z-50 m-auto flex h-fit max-h-[calc(100dvh-1.5rem)] w-[calc(100%-2rem)] flex-col overflow-hidden rounded-3xl bg-dasar text-malam shadow-2xl focus-visible:outline-none",
            "duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-bottom-4 motion-reduce:animate-none",
            foto ? "max-w-[20.5rem] md:max-w-[46rem]" : "max-w-[26rem]",
          )}
        >
          {/* Hanya isinya yang digulir, supaya tombol tutup tetap di tempat di layar pendek.
              Teks di kiri, potret di kanan. Di ponsel potret mengecil di samping judul supaya popup
              tidak menutupi beranda, dan ruang kosong di atasnya dipakai tombol tutup. */}
          <div
            className={cn(
              "min-h-0 overflow-y-auto",
              foto ? "grid grid-cols-[minmax(0,1fr)_5.5rem] gap-x-3.5 gap-y-3 p-5 pt-16 md:grid-cols-[minmax(0,1fr)_17rem] md:gap-0 md:p-0" : "p-5 md:p-8",
            )}
          >
            {foto ? (
              <PanggungFoto
                src={foto}
                alt={chairman.name ? `Foto ${chairman.name}` : "Foto ketua cabang"}
                className="col-start-2 row-span-2 row-start-1 min-h-[8.5rem] rounded-2xl md:row-span-1 md:min-h-[26rem] md:rounded-none"
              />
            ) : null}
            <div className={foto ? "contents md:col-start-1 md:row-start-1 md:flex md:flex-col md:justify-center md:p-8" : "flex flex-col"}>
              <DialogTitle
                className={cn(
                  "text-balance font-judul font-extrabold leading-tight tracking-tight",
                  foto ? "col-start-1 row-start-1 self-end text-[1.05rem] md:text-[1.6rem]" : "pr-9 text-xl md:text-[1.6rem]",
                )}
              >
                {chairman.greetingTitle || `Selamat datang di ${siteName}`}
              </DialogTitle>
              <DialogDescription
                asChild
                className={cn(
                  "max-w-[46ch] space-y-2 text-[0.9rem] leading-relaxed text-malam md:mt-4 md:text-[0.98rem]",
                  foto ? "col-span-2 row-start-3" : "mt-2.5",
                )}
              >
                <div>
                  {isi.map((text, index) => (
                    <p key={index}>{text}</p>
                  ))}
                </div>
              </DialogDescription>
              <div className={foto ? "col-start-1 row-start-2 self-start md:mt-5 md:border-t md:border-garis md:pt-4" : "mt-3.5 border-t border-garis pt-3 md:mt-5 md:pt-4"}>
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
