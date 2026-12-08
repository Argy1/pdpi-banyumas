/** Foto bila ada; bila belum, bidang polos berlogo. */
export function Sampul({ src, alt = "", className = "" }: { src: string | null; alt?: string; className?: string }) {
  return src ? (
    <img src={src} alt={alt} loading="lazy" className={`object-cover ${className}`} />
  ) : (
    <span aria-hidden="true" className={`grid place-items-center bg-slamet ${className}`}>
      <img src="/logo-pdpi.webp" alt="" className="h-1/2 max-h-20 rounded-full bg-white p-1 opacity-82" />
    </span>
  );
}

/** Foto orang bila ada; bila belum, huruf pertama namanya (gelar di depan dilewati). */
export function Potret({ nama, src, className = "" }: { nama: string; src: string | null; className?: string }) {
  if (src) return <img src={src} alt={`Foto ${nama}`} loading="lazy" className={`shrink-0 rounded-full object-cover ${className}`} />;

  const huruf = nama.replace(/^((dr|drg|prof)\.?\s+)+/i, "").charAt(0).toUpperCase();

  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full bg-slamet font-judul text-xl font-extrabold text-white ${className}`}>
      {huruf}
    </span>
  );
}
