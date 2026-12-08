// Susunan tab Pengaturan Cabang di admin demo dan cara isiannya disimpan.
import type { Settings } from "@/lib/api";

type Item = { path: string; label: string; area?: boolean; type?: "number" };

export const tabs: { id: string; label: string; fields: Item[] }[] = [
  {
    id: "identitas",
    label: "Identitas",
    fields: [
      { path: "name", label: "Nama resmi" },
      { path: "shortName", label: "Nama singkat" },
      { path: "englishName", label: "Nama bahasa Inggris" },
      { path: "tagline", label: "Moto" },
      { path: "foundedYear", label: "Tahun cabang berdiri", type: "number" },
      { path: "coverageArea", label: "Wilayah cakupan", area: true },
    ],
  },
  {
    id: "beranda",
    label: "Beranda",
    fields: [
      { path: "hero.title", label: "Judul beranda" },
      { path: "hero.subtitle", label: "Kalimat di bawah judul", area: true },
      { path: "hero.credit", label: "Kredit foto unggahan" },
    ],
  },
  {
    id: "kontak",
    label: "Kontak",
    fields: [
      { path: "address", label: "Alamat sekretariat", area: true },
      { path: "postalCode", label: "Kode pos" },
      { path: "email", label: "Email" },
      { path: "phone", label: "Telepon" },
      { path: "whatsapp", label: "WhatsApp" },
      { path: "serviceHours", label: "Jam layanan" },
    ],
  },
  {
    id: "tautan",
    label: "Tautan",
    fields: [
      { path: "mapsUrl", label: "Tautan Google Maps" },
      { path: "directoryUrl", label: "Direktori anggota" },
      { path: "membershipUrl", label: "Tautan keanggotaan" },
      { path: "social.instagram", label: "Instagram" },
      { path: "social.facebook", label: "Facebook" },
      { path: "social.youtube", label: "YouTube" },
    ],
  },
  {
    id: "ketua",
    label: "Ketua",
    fields: [
      { path: "chairman.name", label: "Nama dan gelar ketua" },
      { path: "chairman.greetingTitle", label: "Judul sambutan" },
      { path: "chairman.greeting", label: "Isi sambutan", area: true },
      { path: "chairman.quote", label: "Kutipan", area: true },
    ],
  },
  {
    id: "profil",
    label: "Profil",
    fields: [
      { path: "history", label: "Sejarah cabang", area: true },
      { path: "vision", label: "Visi", area: true },
      { path: "mission", label: "Misi (satu per baris)", area: true },
    ],
  },
];

/** Kolom berisi tautan hanya menerima alamat web. */
const tautan = ["mapsUrl", "directoryUrl", "membershipUrl", "social.instagram", "social.facebook", "social.youtube"];

export function ambil(settings: Settings, path: string): string {
  const nilai = path.split(".").reduce<unknown>((node, key) => (node as Record<string, unknown>)?.[key], settings);
  return Array.isArray(nilai) ? nilai.join("\n") : String(nilai ?? "");
}

export function terapkan(settings: Settings, values: Record<string, string>): Settings {
  const hasil = structuredClone(settings) as unknown as Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

  for (const { fields } of tabs) {
    for (const { path, type } of fields) {
      const teks = (values[path] ?? "").trim();
      const nilai =
        path === "mission"
          ? teks.split("\n").map((baris) => baris.trim()).filter(Boolean)
          : tautan.includes(path) && !/^https?:\/\//i.test(teks)
            ? null
            : type === "number"
              ? Number(teks) || null
              : teks || (path === "name" ? settings.name : null);
      const [pertama, kedua] = path.split(".");
      if (kedua) hasil[pertama][kedua] = nilai;
      else hasil[pertama] = nilai;
    }
  }

  return hasil as unknown as Settings;
}
