// Isi rekaan untuk versi demo (presentasi). Semuanya diberi tanda "Contoh"
// supaya tidak terbaca sebagai informasi resmi cabang. Data asli cabang tidak
// ditulis di sini; ia diberikan saat build lewat variabel DEMO_DATA.
import type {
  DocumentItem,
  EventItem,
  Faq,
  GalleryItem,
  ManagementData,
  NewsDetail,
  ProgramData,
  Settings,
} from "@/lib/api";
import type { DemoMessage } from "@/demo/store";
// Gambar ilustrasi dari web versi lama; hanya ikut ke build demo.
import gambarBerita from "@/demo/gambar/berita.jpg";
import gambarEvent from "@/demo/gambar/event.jpg";
import gambarKontak from "@/demo/gambar/kontak.jpg";
import gambarPengurus from "@/demo/gambar/pengurus.jpg";

export const contohSettings: Settings = {
  name: "PDPI Cabang Banyumas",
  shortName: "PDPI Banyumas",
  englishName: "Indonesian Society of Respirology (ISR)",
  tagline: "Professional • Dignity • Proactive • Integrity",
  foundedYear: null,
  coverageArea: null,
  address: null,
  postalCode: null,
  mapsUrl: null,
  email: null,
  phone: null,
  whatsapp: null,
  serviceHours: null,
  contactPerson: null,
  social: { instagram: null, facebook: null, youtube: null, x: null },
  membershipUrl: null,
  logoUrl: null,
  heroImageUrl: null,
  heroCards: [],
  chairman: { name: null, photoUrl: null, greetingTitle: null, greeting: null, quote: null },
  history: null,
  vision: null,
  mission: [],
  mars: { audioUrl: null, scoreUrl: null },
};

const posisi = [
  ["Ketua", "Pengurus Harian"],
  ["Sekretaris", "Pengurus Harian"],
  ["Bendahara", "Pengurus Harian"],
  ["Anggota", "Bidang Ilmiah (Contoh)"],
] as const;

export const contohManagement: ManagementData = {
  period: {
    label: "Contoh",
    startYear: 2026,
    endYear: 2029,
    decreeNumber: null,
    decreeIssuer: null,
    decreeDate: null,
    decreeUrl: null,
    uniqueMembers: posisi.length,
    members: posisi.map(([position, division], index) => ({
      id: index + 1,
      name: `Nama Contoh ${index + 1}`,
      position,
      division,
      photoUrl: null,
    })),
  },
  stats: [],
};

/** Tanggal dihitung dari hari ini supaya acara contoh selalu tampak akan datang. */
function dalam(hari: number, jam = 8) {
  const tanggal = new Date();
  tanggal.setDate(tanggal.getDate() + hari);
  tanggal.setHours(jam, 0, 0, 0);
  return tanggal.toISOString();
}

function acara(slug: string, extra: Pick<EventItem, "title" | "category" | "categoryLabel" | "format" | "formatLabel" | "city" | "venue"> & { hari: number }): EventItem {
  const { hari, ...rest } = extra;
  return {
    slug,
    ...rest,
    startsAt: dalam(hari),
    endsAt: dalam(hari, 15),
    quota: 100,
    skp: null,
    posterUrl: null,
    hasEnded: hari < 0,
    registrationStatus: hari < 0 ? "closed" : "open",
    registrationLabel: hari < 0 ? "Ditutup" : "Dibuka",
    registrationUrl: null,
    description: "Ini acara contoh untuk memperlihatkan tampilan halaman. Jadwal, tempat, dan kuota bukan informasi sungguhan.",
  };
}

export const contohEvents: EventItem[] = [
  acara("contoh-simposium-respirasi", { title: "Contoh: Simposium Kesehatan Respirasi", category: "ilmiah", categoryLabel: "Ilmiah", format: "hybrid", formatLabel: "Hybrid", city: "Purwokerto", venue: "Lokasi contoh", hari: 24 }),
  acara("contoh-pelatihan-spirometri", { title: "Contoh: Pelatihan Spirometri Dasar", category: "pelatihan", categoryLabel: "Pelatihan", format: "offline", formatLabel: "Offline", city: "Purwokerto", venue: "Lokasi contoh", hari: 52 }),
  acara("contoh-penyuluhan-tbc", { title: "Contoh: Penyuluhan Tuberkulosis untuk Masyarakat", category: "pengabdian", categoryLabel: "Pengabdian", format: "offline", formatLabel: "Offline", city: "Cilacap", venue: "Lokasi contoh", hari: 80 }),
  acara("contoh-diskusi-kasus", { title: "Contoh: Diskusi Kasus Daring", category: "ilmiah", categoryLabel: "Ilmiah", format: "online", formatLabel: "Online", city: null, venue: null, hari: -30 }),
];

/** Gambar pengganti bertuliskan "Contoh", dalam warna web. */
export function gambar(judul: string, warna = "#0e1d34") {
  // Judul bisa diketik di admin demo, jadi tanda khusus XML diganti.
  const tulisan = judul.slice(0, 34).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="${warna}"/><circle cx="980" cy="140" r="260" fill="#ffffff" fill-opacity="0.07"/><circle cx="160" cy="720" r="320" fill="#ffffff" fill-opacity="0.05"/><text x="600" y="390" text-anchor="middle" font-family="sans-serif" font-size="64" font-weight="700" fill="#ffffff">${tulisan}</text><text x="600" y="460" text-anchor="middle" font-family="sans-serif" font-size="32" fill="#ffffff" fill-opacity="0.75">Foto contoh</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const kartu = (title: string, subtitle: string, description: string, url: string, imageUrl: string) => ({
  title,
  subtitle,
  description: `Ilustrasi · ${description}`,
  url,
  imageUrl,
});

/** Kartu geser beranda; dipakai selama data asli belum punya foto sendiri. */
export const contohHeroCards: Settings["heroCards"] = [
  kartu("Pengurus", "Susunan Pengurus", "Pengurus masa bakti berjalan.", "/pengurus", gambarPengurus),
  kartu("Event", "Agenda Kegiatan Ilmiah", "Seminar, workshop, dan pengabdian.", "/event", gambarEvent),
  kartu("Berita", "Editorial dan Publikasi", "Kabar organisasi dan kegiatan.", "/berita", gambarBerita),
  kartu("Kontak", "Hubungi Sekretariat", "Terhubung ke sekretariat cabang.", "/kontak", gambarKontak),
];

function berita(slug: string, title: string, category: string, categoryLabel: string, hariLalu: number, coverUrl: string): NewsDetail {
  return {
    slug,
    title,
    category,
    categoryLabel,
    excerpt: "Berita contoh untuk memperlihatkan tampilan daftar dan halaman baca.",
    coverUrl,
    author: "Penulis contoh",
    publishedAt: dalam(-hariLalu),
    bodyHtml:
      "<p>Ini isi berita contoh. Tidak ada kegiatan sungguhan yang diceritakan di sini.</p><h2>Yang bisa ditulis admin</h2><ul><li>Judul, ringkasan, dan foto sampul</li><li>Isi berita dengan subjudul, daftar, dan tautan</li><li>Penanda berita utama</li></ul><p>Setelah web dipasang di server, berita ditulis lewat panel admin.</p>",
  };
}

export const contohNews: NewsDetail[] = [
  berita("contoh-rapat-kerja", "Contoh: Rapat Kerja Pengurus Cabang", "organisasi", "Organisasi", 3, gambarPengurus),
  berita("contoh-kuliah-ilmiah", "Contoh: Kuliah Ilmiah Penyakit Paru Obstruktif", "ilmiah", "Ilmiah", 12, gambarEvent),
  berita("contoh-buletin", "Contoh: Buletin Kesehatan Paru", "kegiatan", "Kegiatan", 25, gambarBerita),
  berita("contoh-layanan", "Contoh: Layanan Informasi Sekretariat", "organisasi", "Organisasi", 40, gambarKontak),
];

function dokumen(id: number, title: string, category: string, categoryLabel: string, date: string): DocumentItem {
  return {
    id,
    title,
    category,
    categoryLabel,
    fileType: "txt",
    fileSize: 180,
    version: null,
    date,
    // Awalan /storage membuat tautan diperlakukan sebagai unduhan, bukan halaman.
    downloadUrl: "/storage/contoh-dokumen.txt",
  };
}

export const contohDocuments: DocumentItem[] = [
  dokumen(1, "Contoh: Formulir Pendaftaran Kegiatan", "administratif", "Administratif", "2026-10-14"),
  dokumen(2, "Contoh: Panduan Praktik Klinis", "klinis", "Klinis", "2026-08-02"),
  dokumen(3, "Contoh: Laporan Kegiatan Tahunan", "laporan", "Laporan", "2026-01-20"),
];

export const contohGalleries: GalleryItem[] = [
  ["Simposium", "Ilmiah", gambarEvent],
  ["Rapat Pengurus", "Organisasi", gambarPengurus],
  ["Publikasi", "Ilmiah", gambarBerita],
  ["Sekretariat", "Organisasi", gambarKontak],
].map(([title, category, imageUrl], index) => ({
  id: index + 1,
  title: `Contoh: ${title}`,
  category,
  imageUrl,
  takenOn: null,
}));

export const contohPrograms: ProgramData = {
  programs: [
    { id: 1, title: "Contoh: Pendidikan Berkelanjutan", pillar: "Pendidikan", status: "berjalan", statusLabel: "Berjalan", output: "Contoh keluaran program", outcome: "Contoh hasil yang dituju", beneficiary: "Anggota" },
    { id: 2, title: "Contoh: Edukasi Kesehatan Paru", pillar: "Pengabdian", status: "rencana", statusLabel: "Rencana", output: "Contoh keluaran program", outcome: "Contoh hasil yang dituju", beneficiary: "Masyarakat" },
  ],
  roadmap: [
    { id: 1, year: 2027, quarter: 1, status: "rencana", statusLabel: "Rencana", task: "Contoh: penyusunan jadwal kegiatan" },
    { id: 2, year: 2027, quarter: 2, status: "rencana", statusLabel: "Rencana", task: "Contoh: pelaksanaan pelatihan pertama" },
  ],
};

const pesan = (nama: string, topic: string, message: string, hariLalu: number, status: DemoMessage["status"]): DemoMessage => ({
  name: nama,
  email: "pengirim@example.com",
  topic,
  message,
  receivedAt: dalam(-hariLalu, 10),
  status,
});

export const contohMessages: DemoMessage[] = [
  pesan("Contoh: Pengirim A", "keanggotaan", "Pesan contoh: menanyakan syarat pendaftaran anggota.", 1, "baru"),
  pesan("Contoh: Pengirim B", "kolaborasi", "Pesan contoh: menawarkan kerja sama penyuluhan kesehatan paru.", 4, "dibaca"),
  pesan("Contoh: Pengirim C", "event", "Pesan contoh: menanyakan jadwal pelatihan berikutnya.", 9, "selesai"),
];

export const contohFaqs: Faq[] = [
  { id: 1, question: "Contoh: bagaimana cara menghubungi sekretariat?", answer: "Jawaban contoh. Admin dapat mengisi pertanyaan dan jawaban sendiri.", tag: "Contoh" },
];
