// Pengganti API Laravel untuk versi demo: menjawab dari data di dalam browser.
// Hanya ikut ke hasil build bila VITE_DEMO=1 (lihat .env.demo).
import {
  ApiError,
  type DocumentList,
  type EventList,
  type HomeData,
  type ManagementData,
  type NewsList,
  type NewsItem,
  type Paged,
  type Settings,
  type Stat,
} from "@/lib/api";
import {
  contohDocuments,
  contohEvents,
  contohFaqs,
  contohGalleries,
  contohManagement,
  contohNews,
  contohPrograms,
  contohSettings,
} from "@/demo/contoh";

export type DemoData = { settings?: Settings; management?: ManagementData };

/** Data asli cabang (jawaban /settings dan /management) yang diberikan saat build. */
export function bacaData(teks: string): DemoData {
  if (!teks) return {};
  try {
    return JSON.parse(teks) as DemoData;
  } catch {
    throw new Error("DEMO_DATA bukan JSON yang sah.");
  }
}

const asli = bacaData(typeof __DEMO_DATA__ === "string" ? __DEMO_DATA__ : "");
const settings = asli.settings ?? contohSettings;
const management = asli.management ?? contohManagement;

const cocok = (kata: string, ...teks: (string | null)[]) => teks.join(" ").toLowerCase().includes(kata.toLowerCase());

function halaman<T>(semua: T[], params: URLSearchParams, perHalaman: number): Paged<T> {
  const lastPage = Math.max(1, Math.ceil(semua.length / perHalaman));
  const page = Math.min(Math.max(1, Number(params.get("page")) || 1), lastPage);

  return { data: semua.slice((page - 1) * perHalaman, page * perHalaman), meta: { total: semua.length, page, lastPage } };
}

function daftarAcara(params: URLSearchParams): EventList {
  const q = params.get("q") ?? "";
  const hasil = contohEvents
    .filter((item) => !q || cocok(q, item.title, item.city, item.venue))
    .filter((item) => (["city", "format", "category"] as const).every((key) => !params.get(key) || item[key] === params.get(key)))
    .sort((a, b) => (params.get("sort") === "oldest" ? 1 : -1) * a.startsAt.localeCompare(b.startsAt));
  const cities = [...new Set(contohEvents.flatMap((item) => (item.city ? [item.city] : [])))].sort();

  return { ...halaman(hasil, params, 6), facets: { cities }, stats: [] };
}

const ringkas = ({ bodyHtml, ...item }: (typeof contohNews)[number]): NewsItem => item;

function daftarBerita(params: URLSearchParams): NewsList {
  const q = params.get("q") ?? "";
  const hasil = contohNews
    .filter((item) => !q || cocok(q, item.title, item.excerpt))
    .filter((item) => !params.get("category") || item.category === params.get("category"))
    .sort((a, b) => (params.get("sort") === "oldest" ? 1 : -1) * a.publishedAt!.localeCompare(b.publishedAt!))
    .map(ringkas);

  return { ...halaman(hasil, params, 6), featured: ringkas(contohNews[0]), stats: [] };
}

function daftarDokumen(params: URLSearchParams): DocumentList {
  const q = params.get("q") ?? "";
  const sort = params.get("sort");
  const hasil = contohDocuments
    .filter((item) => !q || cocok(q, item.title))
    .filter((item) => !params.get("category") || item.category === params.get("category"))
    .filter((item) => !params.get("type") || item.fileType === params.get("type"))
    .filter((item) => !params.get("year") || item.date.startsWith(params.get("year")!))
    .sort((a, b) => (sort === "az" ? a.title.localeCompare(b.title) : (sort === "oldest" ? 1 : -1) * a.date.localeCompare(b.date)));
  const unik = (nilai: string[]) => [...new Set(nilai)].sort();

  return {
    ...halaman(hasil, params, 10),
    facets: { types: unik(contohDocuments.map((item) => item.fileType!)), years: unik(contohDocuments.map((item) => item.date.slice(0, 4))).reverse() },
    stats: [],
  };
}

function beranda(): HomeData {
  const stats: Stat[] = management.period ? [{ label: "Pengurus", value: management.period.uniqueMembers, suffix: null }] : [];

  return {
    stats,
    events: contohEvents.filter((item) => !item.hasEnded).slice(0, 4),
    news: contohNews.slice(0, 4).map(ringkas),
    documents: contohDocuments.slice(0, 3),
    galleries: contohGalleries.slice(0, 6),
    partners: [],
  };
}

function jawab(path: string, params: URLSearchParams): unknown {
  const tetap: Record<string, () => unknown> = {
    "/settings": () => settings,
    "/home": beranda,
    "/management": () => management,
    "/programs": () => contohPrograms,
    "/young-members": () => [],
    "/milestones": () => [],
    "/faqs": () => contohFaqs,
    "/galleries": () => contohGalleries,
    "/events": () => daftarAcara(params),
    "/news": () => daftarBerita(params),
    "/documents": () => daftarDokumen(params),
  };

  if (path in tetap) return tetap[path]();
  if (path.startsWith("/stats/")) return [];

  const [, bagian, slug] = path.split("/");
  if (bagian === "events") return contohEvents.find((item) => item.slug === decodeURIComponent(slug));
  if (bagian === "news") return contohNews.find((item) => item.slug === decodeURIComponent(slug));

  return undefined;
}

export async function demoRequest<T>(url: string, init?: RequestInit): Promise<T> {
  const { pathname, searchParams } = new URL(url, "http://demo.local");

  if (init?.method === "POST") {
    // Dikirim sebagai galat isian supaya kalimatnya tampil di formulir.
    throw new ApiError("Versi demo", 422, { demo: ["Ini versi demo, jadi pesan tidak dikirim."] });
  }

  const hasil = jawab(pathname, searchParams);
  if (hasil === undefined) throw new ApiError("Data tidak ditemukan.", 404);

  return hasil as T;
}
