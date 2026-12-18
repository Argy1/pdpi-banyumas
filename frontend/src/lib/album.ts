import type { GalleryItem } from "@/lib/api";
import { formatDate } from "@/lib/format";

export const keteranganAlbum = (album: GalleryItem) => [album.category, formatDate(album.takenOn)].filter(Boolean).join(" · ");

/** Semua foto album; album tanpa daftar foto memakai sampulnya saja. */
export const fotoAlbum = (album: GalleryItem) => (album.photos?.length ? album.photos : [album.imageUrl]);
