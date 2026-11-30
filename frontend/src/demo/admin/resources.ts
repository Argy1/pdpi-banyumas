// Daftar menu admin demo: kolom tabel dan isian formulir, meniru panel Filament.
import {
  Building2,
  CalendarDays,
  ChartColumn,
  CircleHelp,
  ClipboardList,
  Clock,
  FileText,
  GraduationCap,
  Image,
  Map,
  Newspaper,
  Users,
  type LucideIcon,
} from "lucide-react";
import { formatDate } from "@/lib/format";
import { documentCategories, eventCategories, eventFormats, newsCategories } from "@/lib/options";
import { gambar } from "@/demo/contoh";
import type { Collection, Row } from "@/demo/store";

export type Values = Record<string, string | boolean>;
type Option = { label: string; value: string };

export type Field = {
  key: string;
  label: string;
  type?: "text" | "textarea" | "number" | "date" | "datetime-local" | "select" | "checkbox";
  required?: boolean;
  options?: Option[];
  initial?: string;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- satu tabel untuk banyak bentuk data
export type AnyRow = Row<Record<string, any>>;

export type Resource = {
  slug: string;
  collection: Collection;
  label: string;
  one: string;
  group: "Konten" | "Organisasi" | "Beranda";
  icon: LucideIcon;
  columns: { label: string; value: (row: AnyRow) => string }[];
  fields: Field[];
  /** Nama saklar tampil; kosong bila baris selalu tampil. */
  shownLabel?: string;
  /** Isi formulir dari baris; bawaan memakai kolom bernama sama. */
  read?: (row: AnyRow) => Values;
  /** Melengkapi baris dengan kolom turunan sebelum disimpan. */
  build?: (values: Values, old: AnyRow | undefined) => Record<string, unknown>;
};

const tanpaSemua = (options: Option[]) => options.filter((option) => option.value !== "all");
const pilihan = (...labels: string[]) => labels.map((label) => ({ label, value: label }));
export const labelDari = (options: Option[], value: string) => options.find((option) => option.value === value)?.label ?? value;

const statusProgram: Option[] = [
  { label: "Berjalan", value: "berjalan" },
  { label: "Rencana", value: "rencana" },
  { label: "Selesai", value: "selesai" },
];
const statusDaftar: Option[] = [
  { label: "Dibuka", value: "open" },
  { label: "Terbatas", value: "limited" },
  { label: "Ditutup", value: "closed" },
];
const triwulan: Option[] = [1, 2, 3, 4].map((n) => ({ label: `Triwulan ${n}`, value: String(n) }));
const halamanStatistik: Option[] = ["Beranda", "Profil", "Pengurus", "Program", "Event", "Berita", "Dokumen", "Kontak"].map((label) => ({
  label,
  value: label.toLowerCase(),
}));

const teks = (values: Values, key: string) => String(values[key] ?? "").trim();
const atauKosong = (values: Values, key: string) => teks(values, key) || null;
const angka = (values: Values, key: string) => (teks(values, key) === "" ? null : Number(teks(values, key)));

/** Judul menjadi bagian alamat halaman; akhiran waktu menjaga agar tidak kembar. */
const alamat = (judul: string) =>
  `${judul.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "isi"}-${Date.now().toString(36)}`;

/** ISO ke isian tanggal dan jam menurut zona waktu komputer. */
function keIsianWaktu(iso: string) {
  const d = new Date(iso);
  const dua = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${dua(d.getMonth() + 1)}-${dua(d.getDate())}T${dua(d.getHours())}:${dua(d.getMinutes())}`;
}

const entitas: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;" };

export const keTeks = (html: string) =>
  html
    .replace(/<\/(p|h2|h3|li|ul|ol)>/g, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/\n{2,}/g, "\n")
    .trim();

/** Teks biasa menjadi paragraf; tag yang diketik tampil apa adanya, tidak dijalankan. */
export const keHtml = (isi: string) =>
  isi
    .split(/\n+/)
    .filter((baris) => baris.trim())
    .map((baris) => `<p>${baris.replace(/[&<>]/g, (c) => entitas[c])}</p>`)
    .join("");

export const resources: Resource[] = [
  {
    slug: "berita",
    collection: "news",
    label: "Berita",
    one: "berita",
    group: "Konten",
    icon: Newspaper,
    shownLabel: "Terbitkan di web",
    columns: [
      { label: "Judul", value: (r) => r.title },
      { label: "Kategori", value: (r) => r.categoryLabel },
      { label: "Tanggal terbit", value: (r) => formatDate(r.publishedAt) ?? "-" },
      { label: "Utama", value: (r) => (r.featured ? "Ya" : "-") },
    ],
    fields: [
      { key: "title", label: "Judul", required: true },
      { key: "excerpt", label: "Ringkasan", type: "textarea", required: true },
      { key: "body", label: "Isi", type: "textarea", required: true },
      { key: "category", label: "Kategori", type: "select", options: tanpaSemua(newsCategories), required: true },
      { key: "author", label: "Penulis" },
      { key: "featured", label: "Jadikan berita utama", type: "checkbox" },
    ],
    read: (r) => ({ title: r.title, excerpt: r.excerpt, body: keTeks(r.bodyHtml), category: r.category, author: r.author ?? "", featured: r.featured }),
    build: (v, old) => ({
      slug: old?.slug ?? alamat(teks(v, "title")),
      title: teks(v, "title"),
      excerpt: teks(v, "excerpt"),
      // Isi yang tidak diubah mempertahankan susunan aslinya.
      bodyHtml: old && teks(v, "body") === keTeks(old.bodyHtml) ? old.bodyHtml : keHtml(teks(v, "body")),
      category: teks(v, "category"),
      categoryLabel: labelDari(newsCategories, teks(v, "category")),
      author: atauKosong(v, "author"),
      featured: v.featured === true,
      publishedAt: old?.publishedAt ?? new Date().toISOString(),
      coverUrl: old?.coverUrl ?? gambar(labelDari(newsCategories, teks(v, "category"))),
    }),
  },
  {
    slug: "event",
    collection: "events",
    label: "Event",
    one: "event",
    group: "Konten",
    icon: CalendarDays,
    shownLabel: "Tampilkan di web",
    columns: [
      { label: "Judul", value: (r) => r.title },
      { label: "Mulai", value: (r) => formatDate(r.startsAt) ?? "-" },
      { label: "Kota", value: (r) => r.city ?? "-" },
      { label: "Pendaftaran", value: (r) => r.registrationLabel },
    ],
    fields: [
      { key: "title", label: "Judul", required: true },
      { key: "category", label: "Kategori", type: "select", options: tanpaSemua(eventCategories), required: true },
      { key: "format", label: "Format", type: "select", options: tanpaSemua(eventFormats), required: true },
      { key: "startsAt", label: "Mulai", type: "datetime-local", required: true },
      { key: "city", label: "Kota" },
      { key: "venue", label: "Tempat" },
      { key: "description", label: "Deskripsi", type: "textarea" },
      { key: "registrationStatus", label: "Status pendaftaran", type: "select", options: statusDaftar, required: true, initial: "open" },
      { key: "quota", label: "Kuota", type: "number" },
    ],
    read: (r) => ({
      title: r.title,
      category: r.category,
      format: r.format,
      startsAt: keIsianWaktu(r.startsAt),
      city: r.city ?? "",
      venue: r.venue ?? "",
      description: r.description ?? "",
      registrationStatus: r.registrationStatus,
      quota: r.quota?.toString() ?? "",
    }),
    build: (v, old) => {
      const mulai = new Date(teks(v, "startsAt"));
      // Waktu selesai lama dibuang bila jadwal mulai dipindah.
      const samaWaktu = old && keIsianWaktu(old.startsAt) === teks(v, "startsAt");
      return {
        slug: old?.slug ?? alamat(teks(v, "title")),
        title: teks(v, "title"),
        category: teks(v, "category"),
        categoryLabel: labelDari(eventCategories, teks(v, "category")),
        format: teks(v, "format"),
        formatLabel: labelDari(eventFormats, teks(v, "format")),
        startsAt: mulai.toISOString(),
        endsAt: samaWaktu ? old.endsAt : null,
        city: atauKosong(v, "city"),
        venue: atauKosong(v, "venue"),
        description: atauKosong(v, "description"),
        registrationStatus: teks(v, "registrationStatus"),
        registrationLabel: labelDari(statusDaftar, teks(v, "registrationStatus")),
        registrationUrl: old?.registrationUrl ?? null,
        quota: angka(v, "quota"),
        skp: old?.skp ?? null,
        posterUrl: old?.posterUrl ?? null,
        hasEnded: mulai.getTime() < Date.now(),
      };
    },
  },
  {
    slug: "dokumen",
    collection: "documents",
    label: "Dokumen",
    one: "dokumen",
    group: "Konten",
    icon: FileText,
    shownLabel: "Boleh diunduh pengunjung",
    columns: [
      { label: "Judul", value: (r) => r.title },
      { label: "Kategori", value: (r) => r.categoryLabel },
      { label: "Tanggal", value: (r) => formatDate(r.date) ?? "-" },
    ],
    fields: [
      { key: "title", label: "Judul", required: true },
      { key: "category", label: "Kategori", type: "select", options: tanpaSemua(documentCategories), required: true },
      { key: "date", label: "Tanggal dokumen", type: "date", required: true },
      { key: "version", label: "Versi" },
    ],
    build: (v, old) => ({
      id: old?.id ?? Date.now(),
      title: teks(v, "title"),
      category: teks(v, "category"),
      categoryLabel: labelDari(documentCategories, teks(v, "category")),
      date: teks(v, "date"),
      version: atauKosong(v, "version"),
      fileType: "txt",
      fileSize: 180,
      downloadUrl: "/storage/contoh-dokumen.txt",
    }),
  },
  {
    slug: "galeri",
    collection: "galleries",
    label: "Galeri",
    one: "foto",
    group: "Konten",
    icon: Image,
    shownLabel: "Tampilkan di web",
    columns: [
      { label: "Judul", value: (r) => r.title },
      { label: "Kategori", value: (r) => r.category ?? "-" },
      { label: "Tanggal", value: (r) => formatDate(r.takenOn) ?? "-" },
    ],
    fields: [
      { key: "title", label: "Judul", required: true },
      { key: "category", label: "Kategori" },
      { key: "takenOn", label: "Tanggal foto", type: "date" },
    ],
    build: (v, old) => ({
      id: old?.id ?? Date.now(),
      title: teks(v, "title"),
      category: atauKosong(v, "category"),
      takenOn: atauKosong(v, "takenOn"),
      imageUrl: old?.imageUrl ?? gambar(teks(v, "title")),
    }),
  },
  {
    slug: "pengurus",
    collection: "members",
    label: "Pengurus",
    one: "pengurus",
    group: "Organisasi",
    icon: Users,
    columns: [
      { label: "Nama", value: (r) => r.name },
      { label: "Jabatan", value: (r) => r.position },
      { label: "Bidang", value: (r) => r.division },
    ],
    fields: [
      { key: "name", label: "Nama dan gelar", required: true },
      { key: "position", label: "Jabatan", required: true },
      { key: "division", label: "Bidang", required: true },
    ],
    build: (v, old) => ({
      id: old?.id ?? Date.now(),
      name: teks(v, "name"),
      position: teks(v, "position"),
      division: teks(v, "division"),
      photoUrl: old?.photoUrl ?? null,
    }),
  },
  {
    slug: "anggota-muda",
    collection: "youngMembers",
    label: "Anggota Muda",
    one: "anggota muda",
    group: "Organisasi",
    icon: GraduationCap,
    shownLabel: "Tampilkan di web",
    columns: [
      { label: "Nama", value: (r) => r.name },
      { label: "Alumni S1", value: (r) => r.undergraduateSchool ?? "-" },
      { label: "Mulai PPDS", value: (r) => formatDate(r.ppdsStartedOn) ?? "-" },
    ],
    fields: [
      { key: "name", label: "Nama", required: true },
      { key: "undergraduateSchool", label: "Alumni S1" },
      { key: "ppdsStartedOn", label: "Mulai PPDS", type: "date" },
    ],
    build: (v, old) => ({
      id: old?.id ?? Date.now(),
      name: teks(v, "name"),
      undergraduateSchool: atauKosong(v, "undergraduateSchool"),
      ppdsStartedOn: atauKosong(v, "ppdsStartedOn"),
      photoUrl: old?.photoUrl ?? null,
    }),
  },
  {
    slug: "program",
    collection: "programs",
    label: "Program",
    one: "program",
    group: "Organisasi",
    icon: ClipboardList,
    shownLabel: "Tampilkan di web",
    columns: [
      { label: "Judul", value: (r) => r.title },
      { label: "Pilar", value: (r) => r.pillar },
      { label: "Status", value: (r) => r.statusLabel },
    ],
    fields: [
      { key: "title", label: "Judul", required: true },
      { key: "pillar", label: "Pilar", type: "select", options: pilihan("Pendidikan", "Ilmiah", "Pengabdian", "Kemitraan"), required: true },
      { key: "status", label: "Status", type: "select", options: statusProgram, required: true },
      { key: "output", label: "Keluaran" },
      { key: "outcome", label: "Hasil" },
      { key: "beneficiary", label: "Penerima manfaat" },
    ],
    build: (v, old) => ({
      id: old?.id ?? Date.now(),
      title: teks(v, "title"),
      pillar: teks(v, "pillar"),
      status: teks(v, "status"),
      statusLabel: labelDari(statusProgram, teks(v, "status")),
      output: atauKosong(v, "output"),
      outcome: atauKosong(v, "outcome"),
      beneficiary: atauKosong(v, "beneficiary"),
    }),
  },
  {
    slug: "peta-jalan",
    collection: "roadmap",
    label: "Peta Jalan",
    one: "agenda peta jalan",
    group: "Organisasi",
    icon: Map,
    columns: [
      { label: "Tahun", value: (r) => String(r.year) },
      { label: "Triwulan", value: (r) => `Triwulan ${r.quarter}` },
      { label: "Kegiatan", value: (r) => r.task },
      { label: "Status", value: (r) => r.statusLabel },
    ],
    fields: [
      { key: "year", label: "Tahun", type: "number", required: true, initial: String(new Date().getFullYear()) },
      { key: "quarter", label: "Triwulan", type: "select", options: triwulan, required: true },
      { key: "status", label: "Status", type: "select", options: statusProgram, required: true },
      { key: "task", label: "Kegiatan", type: "textarea", required: true },
    ],
    build: (v, old) => ({
      id: old?.id ?? Date.now(),
      year: Number(v.year),
      quarter: Number(v.quarter),
      status: teks(v, "status"),
      statusLabel: labelDari(statusProgram, teks(v, "status")),
      task: teks(v, "task"),
    }),
  },
  {
    slug: "sejarah",
    collection: "milestones",
    label: "Sejarah",
    one: "tonggak sejarah",
    group: "Organisasi",
    icon: Clock,
    columns: [
      { label: "Tahun", value: (r) => String(r.year) },
      { label: "Peristiwa", value: (r) => r.description },
    ],
    fields: [
      { key: "year", label: "Tahun", type: "number", required: true },
      { key: "description", label: "Peristiwa", type: "textarea", required: true },
    ],
    build: (v, old) => ({ id: old?.id ?? Date.now(), year: Number(v.year), description: teks(v, "description") }),
  },
  {
    slug: "mitra",
    collection: "partners",
    label: "Mitra",
    one: "mitra",
    group: "Beranda",
    icon: Building2,
    columns: [
      { label: "Nama", value: (r) => r.name },
      { label: "Singkatan", value: (r) => r.abbreviation ?? "-" },
      { label: "Situs", value: (r) => r.url ?? "-" },
    ],
    fields: [
      { key: "name", label: "Nama", required: true },
      { key: "abbreviation", label: "Singkatan" },
      { key: "url", label: "Situs (diawali https://)" },
    ],
    build: (v, old) => ({
      id: old?.id ?? Date.now(),
      name: teks(v, "name"),
      abbreviation: atauKosong(v, "abbreviation"),
      // Hanya alamat web; skema lain seperti "javascript:" dibuang.
      url: /^https?:\/\//i.test(teks(v, "url")) ? teks(v, "url") : null,
      logoUrl: old?.logoUrl ?? null,
    }),
  },
  {
    slug: "faq",
    collection: "faqs",
    label: "FAQ",
    one: "tanya jawab",
    group: "Beranda",
    icon: CircleHelp,
    columns: [
      { label: "Pertanyaan", value: (r) => r.question },
      { label: "Kata kunci", value: (r) => r.tag ?? "-" },
    ],
    fields: [
      { key: "question", label: "Pertanyaan", required: true },
      { key: "answer", label: "Jawaban", type: "textarea", required: true },
      { key: "tag", label: "Kata kunci" },
    ],
    build: (v, old) => ({ id: old?.id ?? Date.now(), question: teks(v, "question"), answer: teks(v, "answer"), tag: atauKosong(v, "tag") }),
  },
  {
    slug: "statistik",
    collection: "stats",
    label: "Statistik",
    one: "angka statistik",
    group: "Beranda",
    icon: ChartColumn,
    columns: [
      { label: "Keterangan", value: (r) => r.label },
      { label: "Angka", value: (r) => `${r.value}${r.suffix ?? ""}` },
      { label: "Halaman", value: (r) => labelDari(halamanStatistik, r.placement) },
    ],
    fields: [
      { key: "label", label: "Keterangan", required: true },
      { key: "value", label: "Angka", type: "number", required: true },
      { key: "suffix", label: "Akhiran" },
      { key: "placement", label: "Tampil di halaman", type: "select", options: halamanStatistik, required: true },
    ],
    build: (v) => ({ label: teks(v, "label"), value: Number(v.value), suffix: atauKosong(v, "suffix"), placement: teks(v, "placement") }),
  },
];

/** Isi formulir saat dibuka: dari baris yang diubah, atau nilai awal baris baru. */
export function formValues(resource: Resource, row: AnyRow | undefined): Values {
  const isi = row && resource.read ? resource.read(row) : undefined;
  const values: Values = {};

  for (const field of resource.fields) {
    const lama = isi ? isi[field.key] : row?.[field.key];
    values[field.key] = field.type === "checkbox" ? lama === true : String(lama ?? field.initial ?? "");
  }
  if (resource.shownLabel) values.shown = row ? row.shown : true;

  return values;
}

export function toRow(resource: Resource, values: Values, old: AnyRow | undefined): AnyRow {
  return {
    ...old,
    ...resource.build?.(values, old),
    key: old?.key ?? `${resource.slug}-${Date.now().toString(36)}`,
    shown: resource.shownLabel ? values.shown === true : true,
  };
}
