import { useEffect, useRef, useState } from "react";
import { Calendar, Handshake, MapPinned, Users } from "lucide-react";
import { useHome, useSiteName } from "@/hooks/use-api";
import type { Stat } from "@/lib/api";

const styles = [
  { icon: Calendar, tone: "text-teal-bright" },
  { icon: Users, tone: "text-gold" },
  { icon: Handshake, tone: "text-terra-light" },
  { icon: MapPinned, tone: "text-teal-bright" },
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

function StatCard({ stat, index, active }: { stat: Stat; index: number; active: boolean }) {
  const count = useCountUp(stat.value, active);
  const { icon: Icon, tone } = styles[index % styles.length];

  return (
    <article className="group rounded-3xl border border-white/12 bg-white/6 p-6 text-center backdrop-blur-sm transition-all duration-300 hover:bg-white/8">
      <div className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/12 ${tone}`}>
        <Icon size={20} aria-hidden />
      </div>
      <p className={`font-display text-4xl font-bold ${tone}`}>
        {count.toLocaleString("id-ID")}
        {stat.suffix}
      </p>
      <p className="mt-2 text-sm font-semibold text-white">{stat.label}</p>
    </article>
  );
}

/** Baru dipasang setelah datanya ada, sehingga pemantau gulir menemukan elemennya. */
function StatsBand({ stats }: { stats: Stat[] }) {
  const name = useSiteName();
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
      <div className="contour pointer-events-none absolute inset-0 opacity-24" />
      <div className="pointer-events-none absolute left-0 top-0 h-[420px] w-[420px] rounded-full bg-teal/12 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 text-center">
          <span className="section-label-light">
            <span className="h-px w-5 bg-teal-bright" />
            Dalam Angka
            <span className="h-px w-5 bg-teal-bright" />
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">{name} dalam angka</h2>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {stats.map((stat, index) => (
            <div key={`${stat.label}-${index}`} className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]">
              <StatCard stat={stat} index={index} active={active} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StatsSection() {
  const stats = useHome().data?.stats;

  return stats?.length ? <StatsBand stats={stats} /> : null;
}
