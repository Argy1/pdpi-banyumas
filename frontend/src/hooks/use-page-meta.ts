import { useEffect } from "react";
import { useSiteName } from "@/hooks/use-api";

/**
 * Judul tab dan keterangan saat berpindah halaman tanpa muat ulang.
 * Polanya sama dengan yang disisipkan Laravel saat halaman pertama dibuka.
 */
export function usePageMeta(title?: string, description?: string) {
  const name = useSiteName();

  useEffect(() => {
    document.title = title ? `${title} | ${name}` : name;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description || `Website resmi ${name}.`);
  }, [name, title, description]);
}
