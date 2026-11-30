/** Penanda di sudut layar supaya versi demo tidak dikira web resmi. */
export function DemoBanner() {
  return (
    <p className="pointer-events-none fixed bottom-3 left-3 z-50 max-w-[calc(100vw-1.5rem)] rounded-xl border border-white/20 bg-navy/95 px-3 py-2 text-xs font-medium text-white shadow-lg">
      Versi demo. Isi bertanda “Contoh” bukan informasi resmi.
    </p>
  );
}
