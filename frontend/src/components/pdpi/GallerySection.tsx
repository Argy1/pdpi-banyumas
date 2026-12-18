import { JumlahFoto } from "@/components/pdpi/AlbumFoto";
import { JudulBagian } from "@/components/pdpi/JudulBagian";
import { useHome } from "@/hooks/use-api";

export function GallerySection() {
  const photos = useHome().data?.galleries;

  if (!photos?.length) return null;

  const tampil = photos.slice(0, 6);
  // Foto pertama dibuat besar hanya bila jumlahnya mengisi baris dengan pas.
  const besar = tampil.length === 3 || tampil.length === 6;

  return (
    <section id="galeri" className="bg-kabut">
      <div className="wadah py-14 lg:py-20">
        <JudulBagian judul="Galeri kegiatan" ke="/galeri" label="Lihat galeri lengkap" />
        <ul className={`mt-7 grid grid-cols-2 gap-3 ${besar || tampil.length === 5 ? "md:grid-cols-3" : "md:grid-cols-4"}`}>
          {tampil.map((photo, index) => (
            <li key={photo.id} className={index === 0 && besar ? "col-span-2 row-span-2" : ""}>
              <figure className="flex h-full flex-col overflow-hidden rounded-2xl bg-white">
                <div className="relative aspect-[4/3] w-full flex-1">
                  <img src={photo.imageUrl} alt={photo.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  <JumlahFoto album={photo} className="absolute bottom-2 right-2" />
                </div>
                <figcaption className="px-4 py-3 text-sm font-bold leading-snug">{photo.title}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
