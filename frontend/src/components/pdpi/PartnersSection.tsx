import { SmartLink } from "@/components/pdpi/SmartLink";
import { useHome } from "@/hooks/use-api";
import type { Partner } from "@/lib/api";

const cardClass =
  "card-hover-sm block h-full w-full rounded-xl border border-border bg-ivory p-4 text-center transition-all duration-200 hover:border-teal/35";

function PartnerBody({ partner, index }: { partner: Partner; index: number }) {
  return (
    <>
      <div className="mx-auto mb-2 flex h-11 w-11 items-center justify-center overflow-hidden rounded-lg border border-border bg-white">
        {partner.logoUrl ? (
          <img src={partner.logoUrl} alt="" className="h-full w-full object-contain p-1" />
        ) : (
          <span className={`text-[10px] font-black tracking-tight ${index % 2 === 0 ? "text-navy" : "text-teal"}`}>
            {partner.abbreviation || partner.name.slice(0, 3).toUpperCase()}
          </span>
        )}
      </div>
      <p className="text-[11px] leading-snug text-slate-light">{partner.name}</p>
    </>
  );
}

export function PartnersSection() {
  const partners = useHome().data?.partners;

  if (!partners?.length) return null;

  return (
    <section className="relative overflow-hidden border-y border-border bg-white py-16 lg:py-20">
      <div className="pointer-events-none absolute left-0 top-0 h-[220px] w-[220px] rounded-full bg-teal/7 blur-[80px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-9 text-center">
          <h2 className="section-label">
            <span className="h-px w-6 bg-teal" />
            Mitra dan Afiliasi
            <span className="h-px w-6 bg-teal" />
          </h2>
        </div>

        <ul className="flex flex-wrap justify-center gap-4">
          {partners.map((partner, index) => (
            <li key={partner.id} className="w-[calc(50%-0.5rem)] sm:w-36">
              {partner.url ? (
                <SmartLink href={partner.url} className={cardClass}>
                  <PartnerBody partner={partner} index={index} />
                </SmartLink>
              ) : (
                <div className={cardClass}>
                  <PartnerBody partner={partner} index={index} />
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
