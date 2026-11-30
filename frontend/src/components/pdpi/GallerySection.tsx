import { ArrowRight } from "lucide-react";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { useHome, useSiteName } from "@/hooks/use-api";

/** Susunan mosaik hanya rapi bila fotonya lengkap enam; di bawah itu dipakai kotak seragam. */
const mosaic = [
  "md:col-span-2 md:row-span-2 min-h-[340px]",
  "min-h-[165px]",
  "min-h-[165px]",
  "min-h-[188px]",
  "min-h-[188px]",
  "md:col-span-2 min-h-[180px]",
];

export function GallerySection() {
  const name = useSiteName();
  const photos = useHome().data?.galleries;

  if (!photos?.length) return null;

  const full = photos.length >= mosaic.length;

  return (
    <section id="galeri" className="relative overflow-hidden bg-ivory py-24 lg:py-28">
      <div className="divider-teal absolute left-0 right-0 top-0" />
      <div className="pointer-events-none absolute right-0 top-0 h-[240px] w-[240px] rounded-full bg-gold/9 blur-[85px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="section-label">
              <span className="h-px w-5 bg-teal" />
              Galeri
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-navy sm:text-[2.1rem]">Momen kegiatan {name}</h2>
          </div>
          <SmartLink href="/galeri" className="animated-link inline-flex items-center gap-2 text-sm font-semibold text-teal hover:text-teal-light">
            Lihat Galeri Lengkap
            <ArrowRight size={14} />
          </SmartLink>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
          {photos.slice(0, mosaic.length).map((photo, index) => (
            <figure
              key={photo.id}
              className={`group relative overflow-hidden rounded-2xl bg-navy shadow-soft ${full ? mosaic[index] : "min-h-[220px] md:col-span-2"}`}
            >
              <img
                src={photo.imageUrl}
                alt={photo.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/82 via-transparent to-transparent" />
              <figcaption className="absolute bottom-4 left-4 right-4">
                {photo.category ? (
                  <span className="mb-1.5 inline-block rounded-full border border-white/22 bg-white/16 px-2.5 py-0.5 text-[10px] font-semibold text-white">
                    {photo.category}
                  </span>
                ) : null}
                <p className="text-sm font-semibold text-white">{photo.title}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
