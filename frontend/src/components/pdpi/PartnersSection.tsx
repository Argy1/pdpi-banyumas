import { SmartLink } from "@/components/pdpi/SmartLink";
import { useHome } from "@/hooks/use-api";
import type { Partner } from "@/lib/api";

const kotak = "flex items-center gap-3 rounded-full border-2 border-garis bg-white py-2 pl-2 pr-5";

function Isi({ partner }: { partner: Partner }) {
  return (
    <>
      <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full bg-abu text-[0.7rem] font-bold text-wedelan">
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
    <section className="wadah py-10">
      <h2 className="text-2xl">Mitra dan Afiliasi</h2>
      <ul className="mt-4 flex flex-wrap gap-3">
        {partners.map((partner) => (
          <li key={partner.id}>
            {partner.url ? (
              <SmartLink href={partner.url} className={`${kotak} hover:border-wedelan`}>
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
