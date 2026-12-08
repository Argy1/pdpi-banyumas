import { useLocation } from "react-router-dom";

/** Penanda di sudut layar supaya versi demo tidak dikira web resmi. */
export function DemoBanner() {
  // Panel admin demo punya penanda sendiri di bilah atas.
  if (useLocation().pathname.startsWith("/admin")) return null;

  return (
    <p className="pointer-events-none fixed right-3 top-[5.1rem] z-30 max-w-[calc(100vw-1.5rem)] rounded-full border border-white/22 bg-malam/94 px-3 py-1 text-xs font-bold text-white shadow-lg sm:bottom-3 sm:top-auto sm:rounded-xl sm:py-2">
      Versi demo<span className="hidden sm:inline">: gambar ilustrasi, isi “Contoh” tidak resmi.</span>
    </p>
  );
}
