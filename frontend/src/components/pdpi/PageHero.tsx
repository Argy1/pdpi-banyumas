import { ChevronRight } from "lucide-react";
import { SmartLink } from "@/components/pdpi/SmartLink";
import type { PageHeroConfig } from "@/types/pdpi";

/** Kepala halaman: jejak, judul, keterangan, tombol, dan angka ringkas bila ada. */
export function PageHero({ config }: { config: PageHeroConfig }) {
  return (
    <header className="wadah pb-8 pt-6 lg:pt-11">
      <nav aria-label="Jejak halaman" className="mb-4 flex flex-wrap items-center gap-1.5 text-sm text-redup">
        {config.breadcrumbs.map((crumb, index) => (
          <span key={`${crumb.label}-${index}`} className="inline-flex items-center gap-1.5">
            {crumb.href ? (
              <SmartLink href={crumb.href} className="underline underline-offset-4 hover:text-wedelan">
                {crumb.label}
              </SmartLink>
            ) : (
              crumb.label
            )}
            {index < config.breadcrumbs.length - 1 ? <ChevronRight size={14} aria-hidden /> : null}
          </span>
        ))}
      </nav>

      <h1 className="max-w-[18em] text-[2.35rem] leading-[1.04] sm:text-5xl lg:text-[3.5rem]">{config.title}</h1>
      {config.description ? <p className="mt-3 max-w-[60ch] text-[1.05rem] text-redup">{config.description}</p> : null}

      {config.cta || config.secondaryCta ? (
        <div className="mt-6 flex flex-wrap gap-3">
          {config.cta ? (
            <SmartLink href={config.cta.href} className="tombol tombol-kunyit">
              {config.cta.label}
            </SmartLink>
          ) : null}
          {config.secondaryCta ? (
            <SmartLink href={config.secondaryCta.href} className="tombol tombol-garis">
              {config.secondaryCta.label}
            </SmartLink>
          ) : null}
        </div>
      ) : null}

      {config.stats?.length ? (
        <dl className="mt-7 flex flex-wrap gap-x-9 gap-y-3 border-t-2 border-garis pt-4">
          {config.stats.map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-2">
              <dt className="order-2 text-redup">{stat.label}</dt>
              <dd className="font-judul text-2xl font-extrabold tabular-nums text-soga">
                {stat.isYear ? stat.value : stat.value.toLocaleString("id-ID")}
                {stat.suffix}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}
    </header>
  );
}
