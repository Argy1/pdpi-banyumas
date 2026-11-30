import { useState } from "react";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { EmptyState } from "@/components/pdpi/EmptyState";
import { QueryView } from "@/components/pdpi/DataState";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useGalleries, useSiteName } from "@/hooks/use-api";
import type { GalleryItem } from "@/lib/api";
import { formatDate } from "@/lib/format";

const caption = (photo: GalleryItem) => [photo.category, formatDate(photo.takenOn)].filter(Boolean).join(" · ");

function Photos({ photos }: { photos: GalleryItem[] }) {
  const [category, setCategory] = useState("all");
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const categories = Array.from(new Set(photos.flatMap((photo) => (photo.category ? [photo.category] : []))));
  const shown = photos.filter((photo) => category === "all" || photo.category === category);

  return (
    <>
      {categories.length > 1 ? (
        <div className="mb-6 flex flex-wrap gap-2">
          {["all", ...categories].map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
                category === item ? "bg-navy text-white" : "border border-slate-200 bg-white text-slate-dark hover:border-teal/35 hover:text-teal"
              }`}
            >
              {item === "all" ? "Semua" : item}
            </button>
          ))}
        </div>
      ) : null}

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((photo) => (
          <li key={photo.id}>
            <button
              type="button"
              onClick={() => setSelected(photo)}
              className="group block w-full overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-soft transition-all hover:-translate-y-1 hover:shadow-card"
            >
              <img src={photo.imageUrl} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <span className="block p-4">
                <span className="block font-semibold text-navy">{photo.title}</span>
                {caption(photo) ? <span className="mt-1 block text-xs text-slate-light">{caption(photo)}</span> : null}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-h-[92vh] w-[min(94vw,960px)] max-w-none overflow-y-auto rounded-2xl bg-white p-4">
          {selected ? (
            <>
              <img src={selected.imageUrl} alt={selected.title} className="max-h-[72vh] w-full rounded-xl object-contain" />
              <DialogTitle className="font-display text-xl text-navy">{selected.title}</DialogTitle>
              <DialogDescription>{caption(selected) || "Dokumentasi kegiatan"}</DialogDescription>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}

export default function GaleriPage() {
  const name = useSiteName();
  const query = useGalleries();

  return (
    <PageShell title="Galeri" description={`Dokumentasi kegiatan ${name}.`}>
      <PageHero
        config={{
          label: "Galeri",
          title: `Galeri Kegiatan ${name}`,
          description: "Dokumentasi kegiatan ilmiah, organisasi, dan pengabdian masyarakat.",
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Galeri" }],
        }}
      />

      <SectionShell tone="ivory">
        <QueryView query={query}>
          {(photos) =>
            photos.length ? (
              <Photos photos={photos} />
            ) : (
              <EmptyState title="Belum ada foto" description="Dokumentasi akan tampil setelah diunggah oleh sekretariat." />
            )
          }
        </QueryView>
      </SectionShell>
    </PageShell>
  );
}
