// Urutan baca web: tiap halaman menawarkan halaman sesudah dan sebelumnya, tanpa naik ke menu.

export type Halaman = {
  to: `/${string}`;
  judul: string;
  /** Satu kalimat isi halaman, ditulis di bawah judulnya. */
  isi: string;
  /** Halaman sebidang ditampilkan sebagai tab di bawah kepala halaman. */
  grup?: "Profil" | "Berita";
};

export const alur: Halaman[] = [
  { to: "/", judul: "Beranda", isi: "Sorotan dan agenda terdekat" },
  { to: "/tentang", judul: "Tentang", isi: "Data resmi cabang", grup: "Profil" },
  { to: "/tentang/sejarah", judul: "Sejarah", isi: "Perjalanan organisasi", grup: "Profil" },
  { to: "/tentang/visi-misi", judul: "Visi dan Misi", isi: "Arah dan tujuan cabang", grup: "Profil" },
  { to: "/pengurus", judul: "Pengurus", isi: "Susunan masa bakti berjalan", grup: "Profil" },
  { to: "/program", judul: "Program Kerja", isi: "Rencana dan capaian kegiatan", grup: "Profil" },
  { to: "/anggota-muda", judul: "Anggota Muda", isi: "Dokter paru generasi berikutnya", grup: "Profil" },
  { to: "/tentang/ad-art", judul: "AD/ART", isi: "Landasan organisasi", grup: "Profil" },
  { to: "/mars-pdpi", judul: "Mars PDPI", isi: "Lagu dan lirik", grup: "Profil" },
  { to: "/event", judul: "Agenda", isi: "Kegiatan ilmiah dan organisasi" },
  { to: "/berita", judul: "Berita", isi: "Kabar terbaru cabang", grup: "Berita" },
  { to: "/galeri", judul: "Galeri", isi: "Dokumentasi kegiatan", grup: "Berita" },
  { to: "/dokumen", judul: "Dokumen", isi: "Pedoman dan berkas resmi" },
  { to: "/kontak", judul: "Kontak", isi: "Alamat sekretariat dan formulir pesan" },
];

// Alamat lain yang menampilkan halaman yang sama.
const SAMA: Record<string, string> = { "/beranda": "/", "/tentang/mars": "/mars-pdpi" };

export const alamatBaku = (pathname: string) => {
  const rapi = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return SAMA[rapi] ?? rapi;
};

/** Letak halaman dalam urutan baca; -1 untuk halaman isi (satu berita) dan alamat tak dikenal. */
export const posisiAlur = (pathname: string) => alur.findIndex((halaman) => halaman.to === alamatBaku(pathname));
