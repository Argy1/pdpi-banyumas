// Susunan menu, dipakai panel kiri, menu ponsel, dan footer.
export type MenuItem = {
  label: string;
  to: `/${string}`;
  /** Halaman di bawahnya; tampil saat bagian ini sedang dibuka. */
  children?: Array<{ label: string; to: `/${string}` }>;
};

export const menu: MenuItem[] = [
  { label: "Agenda", to: "/event" },
  { label: "Dokumen", to: "/dokumen" },
  { label: "Pengurus", to: "/pengurus" },
  { label: "Berita", to: "/berita", children: [{ label: "Galeri", to: "/galeri" }] },
  {
    label: "Profil",
    to: "/tentang",
    children: [
      { label: "Sejarah", to: "/tentang/sejarah" },
      { label: "Visi & Misi", to: "/tentang/visi-misi" },
      { label: "AD/ART", to: "/tentang/ad-art" },
      { label: "Mars PDPI", to: "/mars-pdpi" },
      { label: "Program Kerja", to: "/program" },
      { label: "Anggota Muda", to: "/anggota-muda" },
    ],
  },
  { label: "Kontak", to: "/kontak" },
];

const di = (pathname: string, to: string) => pathname === to || pathname.startsWith(`${to}/`);

/** Apakah halaman yang dibuka termasuk bagian ini. Beranda menonjolkan agenda. */
export function bagianAktif(item: MenuItem, pathname: string) {
  if (item.to === "/event" && (pathname === "/" || pathname === "/beranda")) return true;
  if (item.to === "/tentang" && pathname === "/tentang/mars") return true;

  return di(pathname, item.to) || !!item.children?.some((child) => di(pathname, child.to));
}
