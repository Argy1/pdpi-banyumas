import { Potret } from "@/components/pdpi/Gambar";
import { JudulBagian } from "@/components/pdpi/JudulBagian";
import { useManagement } from "@/hooks/use-api";
import { groupByDivision } from "@/lib/pdpi-data-utils";

export function ManagementSection() {
  const period = useManagement().data?.period;

  if (!period?.members.length) return null;

  // Bidang pertama pada susunan adalah pengurus inti.
  const [inti, ...bidang] = groupByDivision(period.members);

  return (
    <section id="pengurus" className="bg-kabut">
      <div className="wadah py-14 lg:py-20">
        <JudulBagian judul={`Pengurus ${period.label}`} ke="/pengurus" label="Susunan lengkap" />
        <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {inti.members.map((orang) => (
            <li key={orang.id} className="flex items-center gap-4 rounded-2xl bg-white p-4 lg:flex-col lg:items-start lg:p-6">
              <Potret nama={orang.name} src={orang.photoUrl} className="h-16 w-16 lg:h-[4.5rem] lg:w-[4.5rem]" />
              <span className="min-w-0">
                <span className="block font-bold leading-snug">{orang.name}</span>
                <span className="mt-0.5 block text-sm text-redup">{orang.position}</span>
              </span>
            </li>
          ))}
        </ul>
        {bidang.length ? (
          <ul aria-label="Bidang kerja" className="mt-6 flex flex-wrap gap-2.5">
            {bidang.map((group) => (
              <li key={group.division} className="rounded-full border border-garis bg-white px-4 py-1.5 text-[0.95rem]">
                {group.division}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
