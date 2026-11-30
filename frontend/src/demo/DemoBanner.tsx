import { useLocation } from "react-router-dom";

/** Penanda di sudut layar supaya versi demo tidak dikira web resmi. */
export function DemoBanner() {
  // Panel admin demo punya penanda sendiri di bilah atas.
  if (useLocation().pathname.startsWith("/admin")) return null;

  return (
    <p className="pointer-events-none fixed bottom-[5.2rem] right-3 z-30 lg:bottom-3 max-w-[calc(100vw-1.5rem)] rounded-xl border border-white/22 bg-wulung/94 px-3 py-2 text-xs font-medium text-white shadow-lg">
      Versi demo: gambar ilustrasi, isi “Contoh” tidak resmi.
    </p>
  );
}
