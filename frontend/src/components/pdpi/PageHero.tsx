import { ChevronRight } from "lucide-react";
import { FotoLatar } from "@/components/pdpi/FotoLatar";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { TabHalaman } from "@/components/pdpi/TabHalaman";
import type { PageHeroConfig } from "@/types/pdpi";

/** Kepala halaman dalam: foto pendek berisi jejak, judul, keterangan, dan tombol; angka di bawahnya. */
export function PageHero({ config }: { config: PageHeroConfig }) {
  return (
    <>
      <header className="di-gelap relative isolate overflow-hidden bg-malam text-white">
        <FotoLatar className="object-[50%_46%] md:object-[50%_56%]" />
        <div className="tirai absolute inset-0 -z-10" />
        <div className="wadah flex min-h-[20rem] flex-col justify-end pb-8 pt-28 lg:min-h-[25rem] lg:pb-12 lg:pt-36">
          <nav aria-label="Jejak halaman" className="mb-3 flex flex-wrap items-center gap-1.5 text-sm text-white/82">
            {config.breadcrumbs.map((crumb, index) => (
              <span key={`${crumb.label}-${index}`} className="inline-flex items-center gap-1.5">
                {crumb.href ? (
                  <SmartLink href={crumb.href} className="underline underline-offset-4 hover:text-white">
                    {crumb.label}
                  </SmartLink>
                ) : (
                  crumb.label
                )}
                {index < config.breadcrumbs.length - 1 ? <ChevronRight size={14} aria-hidden /> : null}
              </span>
            ))}
          </nav>

          <h1 className="max-w-[18em] text-[2.15rem] leading-[1.06] sm:text-5xl lg:text-[3.5rem]">{config.title}</h1>
          {config.description ? <p className="mt-3 max-w-[60ch] text-[1.05rem] text-white/94">{config.description}</p> : null}

          {config.cta || config.secondaryCta ? (
            <div className="mt-6 flex flex-wrap gap-3">
              {config.cta ? (
                <SmartLink href={config.cta.href} className="tombol tombol-senja">
                  {config.cta.label}
                </SmartLink>
              ) : null}
              {config.secondaryCta ? (
                <SmartLink href={config.secondaryCta.href} className="tombol tombol-terang">
                  {config.secondaryCta.label}
                </SmartLink>
              ) : null}
            </div>
          ) : null}
        </div>
      </header>

      <TabHalaman />

      {config.stats?.length ? (
        <div className="wadah">
          <dl className="flex flex-wrap gap-x-10 gap-y-2 border-b border-garis py-5">
            {config.stats.map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-2">
                <dt className="order-2 text-redup">{stat.label}</dt>
                <dd className="font-judul text-2xl font-extrabold tabular-nums">
                  {stat.isYear ? stat.value : stat.value.toLocaleString("id-ID")}
                  {stat.suffix}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}
    </>
  );
}
