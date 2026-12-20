// Susunan menu, dipakai menu atas, menu ponsel, dan footer.
export type MenuItem = {
  label: string;
  to: `/${string}`;
  /** Halaman di bawahnya; di layar lebar tampil sebagai menu turun. */
  children?: Array<{ label: string; to: `/${string}` }>;
};

export const menu: MenuItem[] = [
  { label: "Agenda", to: "/event" },
  { label: "Dokumen", to: "/dokumen" },
  { label: "Berita", to: "/berita", children: [{ label: "Galeri", to: "/galeri" }] },
  {
    label: "Profil",
    to: "/tentang",
    // Urutannya sama dengan tab halaman Profil; di menu turun tampil dua kolom.
    children: [
      { label: "Tentang", to: "/tentang" },
      { label: "Sejarah", to: "/tentang/sejarah" },
      { label: "Visi & Misi", to: "/tentang/visi-misi" },
      { label: "Pengurus", to: "/pengurus" },
      { label: "Program Kerja", to: "/program" },
      { label: "Anggota Muda", to: "/anggota-muda" },
      { label: "AD/ART", to: "/tentang/ad-art" },
      { label: "Mars PDPI", to: "/mars-pdpi" },
    ],
  },
  { label: "Kontak", to: "/kontak" },
];

const di = (pathname: string, to: string) => pathname === to || pathname.startsWith(`${to}/`);

/** Apakah halaman yang dibuka termasuk bagian ini. */
export function bagianAktif(item: MenuItem, pathname: string) {
  if (item.to === "/tentang" && pathname === "/tentang/mars") return true;

  return di(pathname, item.to) || !!item.children?.some((child) => di(pathname, child.to));
}
