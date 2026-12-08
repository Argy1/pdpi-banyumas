import { useHome, useSiteName } from "@/hooks/use-api";

/** Angka dari panel admin sebagai daftar ringkas, tanpa hiasan. */
export function StatsSection() {
  const name = useSiteName();
  const stats = useHome().data?.stats;

  if (!stats?.length) return null;

  return (
    <section className="di-gelap bg-slamet text-white">
      <div className="wadah flex flex-wrap items-baseline justify-between gap-x-10 gap-y-5 py-10">
        <h2 className="text-2xl">{name} dalam angka</h2>
        <dl className="flex flex-wrap gap-x-10 gap-y-3">
          {stats.map((stat, index) => (
            <div key={`${stat.label}-${index}`} className="flex items-baseline gap-2.5">
              <dt className="order-2 text-langit">{stat.label}</dt>
              <dd className="font-judul text-3xl font-extrabold tabular-nums">
                {stat.value.toLocaleString("id-ID")}
                {stat.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
