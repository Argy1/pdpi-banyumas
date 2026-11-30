import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

export function useUrlQueryState(defaults: Record<string, string>) {
  const [params, setParams] = useSearchParams();

  const values = useMemo(() => {
    return Object.fromEntries(
      Object.entries(defaults).map(([key, fallback]) => [key, params.get(key) ?? fallback]),
    ) as Record<string, string>;
  }, [defaults, params]);

  const setValue = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (!value || value === defaults[key]) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setParams(next, { replace: true });
  };

  const reset = () => {
    setParams(new URLSearchParams(), { replace: true });
  };

  return { values, setValue, reset };
}
