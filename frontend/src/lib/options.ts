// Pilihan filter. Nilainya harus sama dengan daftar di backend (app/Enums).
import type { FilterOption } from "@/types/pdpi";

const all: FilterOption = { label: "Semua", value: "all" };

export const newsCategories: FilterOption[] = [
  all,
  { label: "Organisasi", value: "organisasi" },
  { label: "Ilmiah", value: "ilmiah" },
  { label: "Kegiatan", value: "kegiatan" },
  { label: "Pengabdian", value: "pengabdian" },
  { label: "Kemitraan", value: "kemitraan" },
  { label: "Advokasi", value: "advokasi" },
];

export const eventCategories: FilterOption[] = [
  all,
  { label: "Ilmiah", value: "ilmiah" },
  { label: "Pelatihan", value: "pelatihan" },
  { label: "Advokasi", value: "advokasi" },
  { label: "Pengabdian", value: "pengabdian" },
  { label: "Kemitraan", value: "kemitraan" },
];

export const eventFormats: FilterOption[] = [
  all,
  { label: "Offline", value: "offline" },
  { label: "Online", value: "online" },
  { label: "Hybrid", value: "hybrid" },
];

export const documentCategories: FilterOption[] = [
  all,
  { label: "Organisasi", value: "organisasi" },
  { label: "Tata Kelola", value: "tata-kelola" },
  { label: "Klinis", value: "klinis" },
  { label: "Administratif", value: "administratif" },
  { label: "Laporan", value: "laporan" },
];

export const contactTopics: FilterOption[] = [
  { label: "Keanggotaan", value: "keanggotaan" },
  { label: "Kolaborasi", value: "kolaborasi" },
  { label: "Dokumen", value: "dokumen" },
  { label: "Event", value: "event" },
];
