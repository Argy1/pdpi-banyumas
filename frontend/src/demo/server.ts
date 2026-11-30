// Pengganti API Laravel untuk versi demo: menjawab dari data di dalam browser.
// Hanya ikut ke hasil build bila VITE_DEMO=1 (lihat .env.demo).
import {
  ApiError,
  type DocumentList,
  type EventItem,
  type EventList,
  type HomeData,
  type ManagementData,
  type NewsDetail,
  type NewsList,
  type NewsItem,
  type Paged,
  type Stat,
} from "@/lib/api";
import { getState, type Row } from "@/demo/store";

/** Isi yang ditandai tampil, tanpa kolom bantu milik demo. */
function tampil<T>(rows: Row<T>[]): T[] {
  return rows.filter((row) => row.shown).map(({ key: _key, shown: _shown, ...item }) => item as T);
}

const cocok = (kata: string, ...teks: (string | null)[]) => teks.join(" ").toLowerCase().includes(kata.toLowerCase());
const unik = (nilai: string[]) => [...new Set(nilai)].sort();

function halaman<T>(semua: T[], params: URLSearchParams, perHalaman: number): Paged<T> {
  const lastPage = Math.max(1, Math.ceil(semua.length / perHalaman));
  const page = Math.min(Math.max(1, Number(params.get("page")) || 1), lastPage);

  return { data: semua.slice((page - 1) * perHalaman, page * perHalaman), meta: { total: semua.length, page, lastPage } };
}

function statistik(placement: string): Stat[] {
  return tampil(getState().stats)
    .filter((item) => item.placement === placement)
    .map(({ label, value, suffix }) => ({ label, value, suffix }));
}

function daftarAcara(params: URLSearchParams): EventList {
  const semua = tampil<EventItem>(getState().events);
  const q = params.get("q") ?? "";
  const hasil = semua
    .filter((item) => !q || cocok(q, item.title, item.city, item.venue))
    .filter((item) => (["city", "format", "category"] as const).every((key) => !params.get(key) || item[key] === params.get(key)))
    .sort((a, b) => (params.get("sort") === "oldest" ? 1 : -1) * a.startsAt.localeCompare(b.startsAt));
  const cities = unik(semua.flatMap((item) => (item.city ? [item.city] : [])));

  return { ...halaman(hasil, params, 6), facets: { cities }, stats: statistik("event") };
}

const ringkas = ({ bodyHtml: _isi, featured: _utama, ...item }: NewsDetail & { featured?: boolean }): NewsItem => item;

/** Berita utama didahulukan, sisanya dari yang terbaru. */
function beritaUrut() {
  return tampil(getState().news).sort(
    (a, b) => Number(b.featured) - Number(a.featured) || b.publishedAt!.localeCompare(a.publishedAt!),
  );
}

function daftarBerita(params: URLSearchParams): NewsList {
  const q = params.get("q") ?? "";
  const hasil = tampil(getState().news)
    .filter((item) => !q || cocok(q, item.title, item.excerpt))
    .filter((item) => !params.get("category") || item.category === params.get("category"))
    .sort((a, b) => (params.get("sort") === "oldest" ? 1 : -1) * a.publishedAt!.localeCompare(b.publishedAt!))
    .map(ringkas);
  const utama = beritaUrut()[0];

  return { ...halaman(hasil, params, 6), featured: utama ? ringkas(utama) : null, stats: statistik("berita") };
}

function daftarDokumen(params: URLSearchParams): DocumentList {
  const semua = tampil(getState().documents);
  const q = params.get("q") ?? "";
  const sort = params.get("sort");
  const hasil = semua
    .filter((item) => !q || cocok(q, item.title))
    .filter((item) => !params.get("category") || item.category === params.get("category"))
    .filter((item) => !params.get("type") || item.fileType === params.get("type"))
    .filter((item) => !params.get("year") || item.date.startsWith(params.get("year")!))
    .sort((a, b) => (sort === "az" ? a.title.localeCompare(b.title) : (sort === "oldest" ? 1 : -1) * a.date.localeCompare(b.date)));

  return {
    ...halaman(hasil, params, 10),
    facets: { types: unik(semua.map((item) => item.fileType!)), years: unik(semua.map((item) => item.date.slice(0, 4))).reverse() },
    stats: statistik("dokumen"),
  };
}

function kepengurusan(): ManagementData {
  const { period, members } = getState();
  const daftar = tampil(members);

  return {
    period: period ? { ...period, members: daftar, uniqueMembers: new Set(daftar.map((item) => item.name)).size } : null,
    stats: statistik("pengurus"),
  };
}

function beranda(): HomeData {
  const state = getState();
  const pengurus = kepengurusan().period?.uniqueMembers;
  const stats = statistik("beranda");

  return {
    stats: stats.length || !pengurus ? stats : [{ label: "Pengurus", value: pengurus, suffix: null }],
    events: tampil(state.events)
      .filter((item) => !item.hasEnded)
      .sort((a, b) => a.startsAt.localeCompare(b.startsAt))
      .slice(0, 4),
    news: beritaUrut().slice(0, 4).map(ringkas),
    documents: tampil(state.documents)
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 3),
    galleries: tampil(state.galleries).slice(0, 6),
    partners: tampil(state.partners),
  };
}

function jawab(path: string, params: URLSearchParams): unknown {
  const state = getState();
  const tetap: Record<string, () => unknown> = {
    "/settings": () => state.settings,
    "/home": beranda,
    "/management": kepengurusan,
    "/programs": () => ({ programs: tampil(state.programs), roadmap: tampil(state.roadmap) }),
    "/young-members": () => tampil(state.youngMembers),
    "/milestones": () => tampil(state.milestones).sort((a, b) => a.year - b.year),
    "/faqs": () => tampil(state.faqs),
    "/galleries": () => tampil(state.galleries),
    "/events": () => daftarAcara(params),
    "/news": () => daftarBerita(params),
    "/documents": () => daftarDokumen(params),
  };

  if (path in tetap) return tetap[path]();

  const [, bagian, slug] = path.split("/");
  if (bagian === "stats") return statistik(slug);
  if (bagian === "events") return tampil(state.events).find((item) => item.slug === decodeURIComponent(slug));
  if (bagian === "news") return tampil(state.news).find((item) => item.slug === decodeURIComponent(slug));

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
