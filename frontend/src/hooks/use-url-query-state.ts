import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

export function useUrlQueryState(defaults: Record<string, string>) {
  const [params, setParams] = useSearchParams();

  const values = useMemo(() => {
    return Object.fromEntries(
      Object.entries(defaults).map(([key, fallback]) => [key, params.get(key) ?? fallback]),
    ) as Record<string, string>;
  }, [defaults, params]);

  // Semua perubahan harus lewat satu pembaruan: pemanggilan berturut-turut
  // memakai `params` lama sehingga yang terakhir menimpa yang sebelumnya.
  const update = (changes: Record<string, string>) => {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(changes)) {
      if (!value || value === defaults[key]) {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    }
    setParams(next, { replace: true });
  };

  const setValue = (key: string, value: string) => update({ [key]: value });

  /** Mengubah pencarian atau filter sekaligus kembali ke halaman pertama. */
  const setFilter = (key: string, value: string) => update({ [key]: value, page: defaults.page });

  const reset = () => {
    setParams(new URLSearchParams(), { replace: true });
  };

  return { values, setValue, setFilter, reset };
}
