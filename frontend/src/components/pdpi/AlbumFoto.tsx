import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { fotoAlbum, keteranganAlbum } from "@/lib/album";
import type { GalleryItem } from "@/lib/api";
import { cn } from "@/lib/utils";

/** Penanda jumlah foto di pojok sampul; tidak muncul untuk album berisi satu foto. */
export function JumlahFoto({ album, className }: { album: GalleryItem; className?: string }) {
  const jumlah = fotoAlbum(album).length;

  if (jumlah < 2) return null;

  return (
    <span className={cn("rounded-full bg-malam/80 px-2.5 py-1 text-xs font-bold tabular-nums text-white", className)}>{jumlah} foto</span>
  );
}

/** Jendela untuk melihat satu album: foto besar, tombol sebelumnya/berikutnya, dan deretan gambar kecil. */
export function AlbumFoto({ album, onClose }: { album: GalleryItem | null; onClose: () => void }) {
  return (
    <Dialog open={album !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[92vh] w-[min(94vw,960px)] max-w-none overflow-y-auto rounded-2xl bg-white p-4">
        {/* Dipasang ulang tiap ganti album supaya selalu mulai dari sampul. */}
        {album ? <Isi key={album.id} album={album} /> : null}
      </DialogContent>
    </Dialog>
  );
}

function Isi({ album }: { album: GalleryItem }) {
  const fotos = fotoAlbum(album);
  const [indeks, setIndeks] = useState(0);
  const banyak = fotos.length > 1;
  const pindah = (arah: 1 | -1) => setIndeks((sekarang) => (sekarang + arah + fotos.length) % fotos.length);

  useEffect(() => {
    if (!banyak) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") pindah(-1);
      if (event.key === "ArrowRight") pindah(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- pindah hanya bergantung pada jumlah foto
  }, [banyak, fotos.length]);

  return (
    <>
      <div className="relative">
        <img src={fotos[indeks]} alt={banyak ? `${album.title}, foto ${indeks + 1} dari ${fotos.length}` : album.title} className="max-h-[66vh] w-full rounded-xl object-contain" />
        {banyak ? (
          <>
            <button
              type="button"
              onClick={() => pindah(-1)}
              aria-label="Foto sebelumnya"
              className="absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-malam/75 text-white hover:bg-malam"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => pindah(1)}
              aria-label="Foto berikutnya"
              className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-malam/75 text-white hover:bg-malam"
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
          </>
        ) : null}
      </div>

      {banyak ? (
        <ul className="flex gap-2 overflow-x-auto pb-1" aria-label="Daftar foto album">
          {fotos.map((foto, index) => (
            <li key={foto} className="shrink-0">
              <button
                type="button"
                onClick={() => setIndeks(index)}
                aria-label={`Lihat foto ${index + 1}`}
                aria-current={index === indeks}
                className={cn("block overflow-hidden rounded-lg border-2", index === indeks ? "border-senja" : "border-transparent opacity-70 hover:opacity-100")}
              >
                <img src={foto} alt="" loading="lazy" className="h-14 w-20 object-cover" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      <DialogTitle className="text-xl">{album.title}</DialogTitle>
      <DialogDescription>
        {[keteranganAlbum(album), banyak ? `Foto ${indeks + 1} dari ${fotos.length}` : ""].filter(Boolean).join(" · ") || "Dokumentasi kegiatan"}
      </DialogDescription>
    </>
  );
}
