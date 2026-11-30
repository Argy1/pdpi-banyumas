import { Link } from "react-router-dom";
import { useHome } from "@/hooks/use-api";

export function GallerySection() {
  const photos = useHome().data?.galleries;

  if (!photos?.length) return null;

  const tampil = photos.slice(0, 6);
  // Foto pertama dibuat besar hanya bila jumlahnya mengisi baris dengan pas.
  const besar = tampil.length === 3 || tampil.length === 6;

  return (
    <section id="galeri" className="bg-abu">
      <div className="wadah py-12 lg:py-16">
        <h2 className="text-[2rem] lg:text-[2.5rem]">Galeri kegiatan</h2>
        <ul className={`mt-6 grid grid-cols-2 gap-3 ${besar || tampil.length === 5 ? "md:grid-cols-3" : "md:grid-cols-4"}`}>
          {tampil.map((photo, index) => (
            <li key={photo.id} className={index === 0 && besar ? "col-span-2 row-span-2" : ""}>
              <figure className="flex h-full flex-col overflow-hidden rounded-2xl bg-white">
                <img src={photo.imageUrl} alt={photo.title} loading="lazy" className="aspect-[4/3] w-full flex-1 object-cover" />
                <figcaption className="px-4 py-3 text-sm font-bold leading-snug">{photo.title}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <Link to="/galeri" className="tautan mt-6 inline-block">
          Lihat galeri lengkap
        </Link>
      </div>
    </section>
  );
}
