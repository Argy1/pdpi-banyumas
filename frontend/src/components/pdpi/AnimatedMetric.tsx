import { useEffect, useMemo, useState } from "react";

type AnimatedMetricProps = {
  value: number;
  suffix?: string | null;
  label: string;
  dark?: boolean;
  /** Tahun ditampilkan apa adanya: tanpa pemisah ribuan dan tanpa hitung naik. */
  isYear?: boolean;
};

export function AnimatedMetric({ value, suffix = "", label, dark = false, isYear = false }: AnimatedMetricProps) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (isYear) return;
    let raf = 0;
    let start = 0;
    const duration = 900;

    const step = (time: number) => {
      if (!start) start = time;
      const progress = Math.min((time - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(value * eased));
      if (progress < 1) raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value, isYear]);

  const tone = useMemo(
    () => (dark ? { title: "text-white", label: "text-white/70", card: "bg-white/8 border-white/14" } : { title: "text-navy", label: "text-slate-brand", card: "bg-white border-slate-200" }),
    [dark],
  );

  return (
    <div className={`rounded-2xl border p-4 shadow-soft ${tone.card}`}>
      <p className={`font-display text-3xl font-bold ${tone.title}`}>
        {isYear ? value : current.toLocaleString("id-ID")}
        {suffix}
      </p>
      <p className={`mt-1 text-sm ${tone.label}`}>{label}</p>
    </div>
  );
}
