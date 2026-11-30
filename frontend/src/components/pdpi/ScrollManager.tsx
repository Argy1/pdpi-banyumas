import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/**
 * Mengatur posisi gulir saat berpindah halaman: ke bagian tujuan bila alamat
 * memakai #bagian, selain itu ke atas. Tombol kembali dibiarkan ditangani browser.
 * Perubahan parameter pencarian sengaja tidak menggulir.
 */
export function ScrollManager() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (hash) {
      // Ditunda sebentar agar halaman tujuan selesai ditata. Sengaja bukan
      // requestAnimationFrame, yang tertahan di tab yang sedang tidak terlihat.
      const timer = window.setTimeout(() => {
        // Langsung melompat: gulir halus dari CSS bisa terhenti saat halaman masih dimuat.
        document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: "instant", block: "start" });
      }, 50);
      return () => window.clearTimeout(timer);
    }
    if (navigationType !== "POP") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname, hash, navigationType]);

  return null;
}
