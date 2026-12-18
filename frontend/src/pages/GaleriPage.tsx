import { useState } from "react";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { EmptyState } from "@/components/pdpi/EmptyState";
import { QueryView } from "@/components/pdpi/DataState";
import { AlbumFoto, JumlahFoto } from "@/components/pdpi/AlbumFoto";
import { useGalleries, useSiteName } from "@/hooks/use-api";
import { keteranganAlbum } from "@/lib/album";
import type { GalleryItem } from "@/lib/api";

function Albums({ albums }: { albums: GalleryItem[] }) {
  const [category, setCategory] = useState("all");
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const categories = Array.from(new Set(albums.flatMap((album) => (album.category ? [album.category] : []))));
  const shown = albums.filter((album) => category === "all" || album.category === category);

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
              className={`tombol ${category === item ? "tombol-malam" : "tombol-garis"}`}
            >
              {item === "all" ? "Semua" : item}
            </button>
          ))}
        </div>
      ) : null}

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((album) => (
          <li key={album.id}>
            <button
              type="button"
              onClick={() => setSelected(album)}
              className="group block h-full w-full overflow-hidden rounded-2xl border border-garis bg-white text-left hover:border-slamet"
            >
              <span className="relative block">
                <img src={album.imageUrl} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
                <JumlahFoto album={album} className="absolute bottom-3 right-3" />
              </span>
              <span className="block p-4">
                <span className="block font-bold group-hover:text-senja-tua">{album.title}</span>
                {keteranganAlbum(album) ? <span className="mt-1 block text-sm text-redup">{keteranganAlbum(album)}</span> : null}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <AlbumFoto album={selected} onClose={() => setSelected(null)} />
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
          title: "Galeri kegiatan",
          description: `Dokumentasi kegiatan ilmiah, organisasi, dan pengabdian masyarakat ${name}.`,
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Berita", href: "/berita" }, { label: "Galeri" }],
        }}
      />

      <SectionShell>
        <QueryView query={query}>
          {(albums) =>
            albums.length ? (
              <Albums albums={albums} />
            ) : (
              <EmptyState title="Belum ada foto" description="Dokumentasi akan tampil setelah diunggah oleh sekretariat." />
            )
          }
        </QueryView>
      </SectionShell>
    </PageShell>
  );
}
