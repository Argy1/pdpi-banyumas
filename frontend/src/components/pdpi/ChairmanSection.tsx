import { Potret } from "@/components/pdpi/Gambar";
import { PanggungFoto } from "@/components/pdpi/PanggungFoto";
import { useManagement, useSettings, useSiteName } from "@/hooks/use-api";
import { paragraphs } from "@/lib/format";

/** Sambutan ketua; hanya tampil bila ketua sudah menulis sambutan atau kutipan. */
export function ChairmanSection() {
  const siteName = useSiteName();
  const chairman = useSettings().data?.chairman;
  const period = useManagement().data?.period;

  if (!chairman?.greeting && !chairman?.quote) return null;

  const isi = paragraphs(chairman.greeting);
  const keterangan = `Ketua ${siteName}${period ? `, masa bakti ${period.label}` : ""}`;

  return (
    <section id="tentang" className="wadah grid scroll-mt-16 gap-8 py-14 md:grid-cols-[17rem_1fr] md:gap-14 lg:py-20">
      <div>
        {chairman.photoUrl ? (
          <PanggungFoto src={chairman.photoUrl} alt={chairman.name ? `Foto ${chairman.name}` : "Foto ketua cabang"} className="aspect-[4/5] w-full max-w-[17rem] rounded-3xl" />
        ) : (
          <Potret nama={chairman.name ?? "Ketua"} src={null} className="h-24 w-24 !text-4xl" />
        )}
        {chairman.name ? <p className="mt-4 font-judul text-xl font-extrabold leading-tight">{chairman.name}</p> : null}
        <p className="mt-1 text-sm text-redup">{keterangan}</p>
      </div>
      <div>
        <h2 className="max-w-[18em] text-[2rem] lg:text-[2.6rem]">{chairman.greetingTitle || "Sambutan ketua"}</h2>
        {chairman.quote ? (
          <blockquote className="mt-5 max-w-[34ch] font-judul text-2xl font-bold leading-snug text-slamet">“{chairman.quote}”</blockquote>
        ) : null}
        {isi.map((text, index) => (
          <p key={index} className="mt-4 max-w-[68ch]">
            {text}
          </p>
        ))}
      </div>
    </section>
  );
}
