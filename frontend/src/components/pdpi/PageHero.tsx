import { ChevronRight } from "lucide-react";
import { AnimatedMetric } from "@/components/pdpi/AnimatedMetric";
import { InfoTicker } from "@/components/pdpi/InfoTicker";
import { SmartLink } from "@/components/pdpi/SmartLink";
import type { PageHeroConfig } from "@/types/pdpi";

type PageHeroProps = {
  config: PageHeroConfig;
  tickerItems?: string[];
};

export function PageHero({ config, tickerItems = [] }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-hero-gradient px-5 py-16 sm:px-8 sm:py-20">
      <div className="contour absolute inset-0 opacity-20" />
      <div className="pointer-events-none absolute -left-20 top-8 h-52 w-52 rounded-full bg-teal/20 blur-[90px]" />
      <div className="pointer-events-none absolute right-0 top-0 h-60 w-60 rounded-full bg-gold/15 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-4 flex flex-wrap items-center gap-1 text-xs text-white/80">
          {config.breadcrumbs.map((crumb, index) => (
            <span key={`${crumb.label}-${index}`} className="inline-flex items-center gap-1.5">
              {crumb.href ? <SmartLink href={crumb.href} className="hover:text-teal-bright">{crumb.label}</SmartLink> : crumb.label}
              {index < config.breadcrumbs.length - 1 ? <ChevronRight size={12} /> : null}
            </span>
          ))}
        </div>

        <p className="section-label-light">
          <span className="h-px w-5 bg-teal-bright" />
          {config.label}
        </p>
        <h1 className="mt-3 max-w-4xl font-display text-4xl font-bold leading-tight text-white sm:text-[3rem]">{config.title}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/72 sm:text-base">{config.description}</p>

        <div className="mt-7 flex flex-wrap gap-3">
          {config.cta ? (
            <SmartLink href={config.cta.href} className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-navy">
              {config.cta.label}
            </SmartLink>
          ) : null}
          {config.secondaryCta ? (
            <SmartLink href={config.secondaryCta.href} className="rounded-xl border border-white/24 bg-white/12 px-5 py-3 text-sm font-semibold text-white">
              {config.secondaryCta.label}
            </SmartLink>
          ) : null}
        </div>

        {config.stats?.length ? (
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {config.stats.map((stat) => (
              <AnimatedMetric key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} isYear={stat.isYear} dark />
            ))}
          </div>
        ) : null}

        {tickerItems.length ? <div className="mt-6"><InfoTicker items={tickerItems} dark /></div> : null}
      </div>
    </section>
  );
}
