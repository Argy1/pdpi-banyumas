import { SmartLink } from "@/components/pdpi/SmartLink";
import { useHome } from "@/hooks/use-api";
import type { Partner } from "@/lib/api";

const kotak = "flex items-center gap-3 rounded-full border border-garis bg-white py-2 pl-2 pr-5";

function Isi({ partner }: { partner: Partner }) {
  return (
    <>
      <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full bg-kabut text-[0.7rem] font-bold text-slamet">
        {partner.logoUrl ? (
          <img src={partner.logoUrl} alt="" className="h-full w-full object-contain p-1" />
        ) : (
          partner.abbreviation || partner.name.slice(0, 3).toUpperCase()
        )}
      </span>
      <span className="text-sm font-bold leading-snug">{partner.name}</span>
    </>
  );
}

export function PartnersSection() {
  const partners = useHome().data?.partners;

  if (!partners?.length) return null;

  return (
    <section className="wadah py-12">
      <h2 className="text-2xl">Mitra dan Afiliasi</h2>
      <ul className="mt-5 flex flex-wrap gap-3">
        {partners.map((partner) => (
          <li key={partner.id}>
            {partner.url ? (
              <SmartLink href={partner.url} className={`${kotak} hover:border-slamet`}>
                <Isi partner={partner} />
              </SmartLink>
            ) : (
              <div className={kotak}>
                <Isi partner={partner} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
