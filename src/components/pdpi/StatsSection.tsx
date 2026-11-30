import { useEffect, useRef, useState } from "react";
import { Calendar, Users, Handshake, MapPinned } from "lucide-react";

const stats = [
  { icon: Calendar, value: 96, suffix: "+", label: "Jumlah Kegiatan", sub: "ilmiah dan pengabdian", tone: "text-teal-bright" },
  { icon: Users, value: 1280, suffix: "+", label: "Anggota Aktif", sub: "dokter paru terdaftar", tone: "text-gold" },
  { icon: Handshake, value: 52, suffix: "+", label: "Kolaborasi", sub: "mitra institusi dan komunitas", tone: "text-terra-light" },
  { icon: MapPinned, value: 15, suffix: "", label: "Wilayah Cakupan", sub: "kabupaten dan kota", tone: "text-teal-bright" },
];

function useCountUp(target: number, active: boolean) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    let raf = 0;
    let start: number | null = null;

    const frame = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 1400, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.floor(target * eased));
      if (p < 1) raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [active, target]);

  return value;
}

function StatCard({ item, active }: { item: (typeof stats)[number]; active: boolean }) {
  const count = useCountUp(item.value, active);
  const Icon = item.icon;

  return (
    <article className="group rounded-3xl border border-white/12 bg-white/5 p-6 text-center backdrop-blur-sm transition-all duration-300 hover:bg-white/8">
      <div className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 ${item.tone}`}>
        <Icon size={20} />
      </div>
      <p className={`font-display text-4xl font-bold ${item.tone}`}>
        {count.toLocaleString()}
        {item.suffix}
      </p>
      <p className="mt-2 text-sm font-semibold text-white">{item.label}</p>
      <p className="mt-1 text-xs text-white/55">{item.sub}</p>
    </article>
  );
}

export function StatsSection() {
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setActive(true);
      },
      { threshold: 0.3 },
    );

    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative overflow-hidden bg-stats-gradient py-24">
      <div className="divider-teal absolute left-0 right-0 top-0" />
      <div className="contour pointer-events-none absolute inset-0 opacity-25" />
      <div className="pointer-events-none absolute left-0 top-0 h-[420px] w-[420px] rounded-full bg-teal/12 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 text-center">
          <span className="section-label-light">
            <span className="h-px w-5 bg-teal-bright" />
            Statistik Dampak
            <span className="h-px w-5 bg-teal-bright" />
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">Dampak yang terukur dan berkelanjutan</h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/60">
            Capaian ini mencerminkan konsistensi kerja kolektif PDPI Surakarta dalam pelayanan respirasi.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <StatCard key={item.label} item={item} active={active} />
          ))}
        </div>
      </div>
    </section>
  );
}
