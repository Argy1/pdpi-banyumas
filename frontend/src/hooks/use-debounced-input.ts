import { useEffect, useRef, useState } from "react";

/**
 * Kotak pencarian yang langsung mengikuti ketikan, tetapi baru meneruskan nilainya
 * setelah pengetikan berhenti sejenak, supaya server tidak dipanggil tiap huruf.
 */
export function useDebouncedInput(value: string, onCommit: (value: string) => void, delay = 350) {
  const [draft, setDraft] = useState(value);
  const commit = useRef(onCommit);
  commit.current = onCommit;
  const last = useRef(value);

  // Perubahan dari luar (tombol reset, tombol kembali) menimpa isi kotak.
  useEffect(() => {
    if (value !== last.current) {
      last.current = value;
      setDraft(value);
    }
  }, [value]);

  useEffect(() => {
    if (draft === last.current) return;
    const timer = setTimeout(() => {
      last.current = draft;
      commit.current(draft);
    }, delay);
    return () => clearTimeout(timer);
  }, [draft, delay]);

  return [draft, setDraft] as const;
}
