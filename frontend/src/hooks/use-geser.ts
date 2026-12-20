import { useRef, type TouchEvent } from "react";

/** Geser jari ke kiri atau kanan. Gerak yang lebih banyak ke atas-bawah dianggap menggulir halaman. */
export function useGeser(sebelumnya: () => void, berikutnya: () => void) {
  const awal = useRef<{ x: number; y: number } | null>(null);

  return {
    onTouchStart: (event: TouchEvent) => {
      awal.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
    },
    onTouchEnd: (event: TouchEvent) => {
      if (!awal.current) return;
      const dx = event.changedTouches[0].clientX - awal.current.x;
      const dy = event.changedTouches[0].clientY - awal.current.y;
      awal.current = null;
      if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
      (dx > 0 ? sebelumnya : berikutnya)();
    },
  };
}
