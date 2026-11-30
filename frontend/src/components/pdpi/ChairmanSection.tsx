import { Potret } from "@/components/pdpi/Motif";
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
    <section id="tentang" className="wadah grid gap-8 py-12 md:grid-cols-[15rem_1fr] md:gap-12 lg:py-16">
      <div>
        {chairman.photoUrl ? (
          <img src={chairman.photoUrl} alt={chairman.name ? `Foto ${chairman.name}` : "Foto ketua cabang"} className="aspect-[4/5] w-full max-w-[15rem] rounded-3xl object-cover object-top" />
        ) : (
          <Potret nama={chairman.name ?? "Ketua"} src={null} className="h-24 w-24 !text-4xl" />
        )}
        {chairman.name ? <p className="mt-4 font-judul text-xl font-extrabold leading-tight">{chairman.name}</p> : null}
        <p className="mt-1 text-sm text-redup">{keterangan}</p>
      </div>
      <div>
        <h2 className="max-w-[18em] text-[2rem] lg:text-[2.5rem]">{chairman.greetingTitle || "Sambutan ketua"}</h2>
        {chairman.quote ? (
          <blockquote className="mt-5 max-w-[34ch] font-judul text-2xl font-semibold leading-snug text-soga">“{chairman.quote}”</blockquote>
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
