import { cn } from "@/lib/utils";

/**
 * Potret di depan langit senja dan siluet Gunung Slamet. Foto yang latarnya sudah
 * dibuang memperlihatkan latar ini; foto biasa menutupinya penuh. Latarnya sengaja
 * gambar datar, bukan foto, supaya tidak terkesan orangnya difoto di sana.
 */
export function PanggungFoto({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div className={cn("langit-senja relative overflow-hidden", className)}>
      <svg viewBox="0 0 390 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 h-full w-full">
        <path d="M0 372 C90 366 170 344 232 300 C272 270 300 236 320 226 L332 232 L342 224 L356 232 C368 244 378 256 390 264 V560 H0Z" className="fill-slamet" />
        <path d="M0 436 C70 402 130 440 200 424 C270 408 320 430 390 402 V560 H0Z" className="fill-malam" />
      </svg>
      <img src={src} alt={alt} className="absolute inset-0 h-full w-full object-cover object-top" />
    </div>
  );
}
