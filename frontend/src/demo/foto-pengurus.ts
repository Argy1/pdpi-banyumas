// Foto pengurus inti untuk versi demo. Dicocokkan lewat jabatan, bukan nama, supaya nama asli
// tetap hanya ada di DEMO_DATA. Hanya ikut ke build demo; web asli memakai foto dari panel admin.
import bendahara from "@/demo/foto/bendahara.webp";
import ketua from "@/demo/foto/ketua.webp";
import sekretaris from "@/demo/foto/sekretaris.webp";

const foto: Record<string, string> = { ketua, sekretaris, bendahara };

type Anggota = { division: string; position: string; photoUrl: string | null };

/** Hanya jabatan inti yang diberi foto; nama bidang lain, termasuk "Ketua" bidang, dibiarkan. */
export function fotoPengurusInti<T extends Anggota>(anggota: T): T {
  if (anggota.photoUrl || !/^pengurus inti$/i.test(anggota.division.trim())) return anggota;

  const url = foto[anggota.position.trim().toLowerCase()];

  return url ? { ...anggota, photoUrl: url } : anggota;
}
