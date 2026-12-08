/**
 * Alamat Direktori PDPI untuk mencari nama. Direktori membaca kata cari dari
 * parameter `q`; saringan cabang sudah menempel di alamat dari panel admin.
 */
export function alamatCari(direktori: string, nama: string) {
  const kata = nama.trim();
  if (!kata) return direktori;

  try {
    const alamat = new URL(direktori);
    alamat.searchParams.set("q", kata);
    return alamat.toString();
  } catch {
    return direktori;
  }
}
