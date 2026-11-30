import { Link } from "react-router-dom";
import { Potret } from "@/components/pdpi/Motif";
import { useManagement } from "@/hooks/use-api";
import { groupByDivision } from "@/lib/pdpi-data-utils";

export function ManagementSection() {
  const period = useManagement().data?.period;

  if (!period?.members.length) return null;

  // Bidang pertama pada susunan adalah pengurus inti.
  const [inti, ...bidang] = groupByDivision(period.members);

  return (
    <section id="pengurus" className="di-gelap mt-6 bg-wedelan text-white">
      <div className="wadah py-11 lg:py-14">
        <h2 className="text-[2rem] lg:text-[2.75rem]">Pengurus {period.label}</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {inti.members.map((orang) => (
            <li key={orang.id} className="flex items-center gap-4 rounded-2xl bg-white p-4 text-wulung">
              <Potret nama={orang.name} src={orang.photoUrl} className="h-16 w-16" />
              <span className="min-w-0">
                <span className="block font-bold leading-snug">{orang.name}</span>
                <span className="block text-sm text-redup">{orang.position}</span>
              </span>
            </li>
          ))}
        </ul>
        {bidang.length ? (
          <ul aria-label="Bidang kerja" className="mt-6 flex flex-wrap gap-2.5">
            {bidang.map((group) => (
              <li key={group.division} className="rounded-full border border-white/38 px-4 py-1.5 text-[0.95rem]">
                {group.division}
              </li>
            ))}
          </ul>
        ) : null}
        <Link to="/pengurus" className="tombol tombol-kunyit mt-7">
          Lihat susunan lengkap
        </Link>
      </div>
    </section>
  );
}
