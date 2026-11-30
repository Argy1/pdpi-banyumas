// "Database" versi demo: data awal dari contoh.ts dan DEMO_DATA, lalu perubahan
// dari panel admin demo disimpan di browser pengunjung saja (sessionStorage).
import { useSyncExternalStore } from "react";
import type {
  DocumentItem,
  EventItem,
  Faq,
  GalleryItem,
  ManagementData,
  ManagementMember,
  ManagementPeriod,
  Milestone,
  NewsDetail,
  Partner,
  Program,
  RoadmapItem,
  Settings,
  Stat,
  YoungMember,
} from "@/lib/api";
import {
  contohDocuments,
  contohEvents,
  contohFaqs,
  contohGalleries,
  contohHeroCards,
  contohManagement,
  contohMessages,
  contohNews,
  contohPrograms,
  contohSettings,
} from "@/demo/contoh";

export type DemoData = { settings?: Settings; management?: ManagementData };

/** Tiap baris punya kunci sendiri dan penanda tampil atau tidak di web. */
export type Row<T = object> = T & { key: string; shown: boolean };

export type DemoMessage = {
  topic: string;
  name: string;
  email: string;
  message: string;
  receivedAt: string;
  status: "baru" | "dibaca" | "selesai";
};

export type DemoState = {
  settings: Settings;
  period: Omit<ManagementPeriod, "members" | "uniqueMembers"> | null;
  members: Row<ManagementMember>[];
  news: Row<NewsDetail & { featured: boolean }>[];
  events: Row<EventItem>[];
  documents: Row<DocumentItem>[];
  galleries: Row<GalleryItem>[];
  programs: Row<Program>[];
  roadmap: Row<RoadmapItem>[];
  youngMembers: Row<YoungMember>[];
  milestones: Row<Milestone>[];
  partners: Row<Partner>[];
  faqs: Row<Faq>[];
  stats: Row<Stat & { placement: string }>[];
  messages: Row<DemoMessage>[];
};

export type Collection = Exclude<keyof DemoState, "settings" | "period">;

/** Data asli cabang (jawaban /settings dan /management) yang diberikan saat build. */
export function bacaData(teks: string): DemoData {
  if (!teks) return {};
  try {
    return JSON.parse(teks) as DemoData;
  } catch {
    throw new Error("DEMO_DATA bukan JSON yang sah.");
  }
}

const rows = <T,>(items: T[], nama: string): Row<T>[] => items.map((item, index) => ({ ...item, key: `${nama}-${index + 1}`, shown: true }));

const denganKartu = (settings: Settings): Settings =>
  settings.heroCards.length ? settings : { ...settings, heroCards: contohHeroCards };

function dataAwal(): DemoState {
  const asli = bacaData(typeof __DEMO_DATA__ === "string" ? __DEMO_DATA__ : "");
  const period = (asli.management ?? contohManagement).period;
  const { members = [], uniqueMembers: _jumlah, ...masaBakti } = period ?? ({} as ManagementPeriod);

  return {
    settings: denganKartu(asli.settings ?? contohSettings),
    period: period ? (masaBakti as DemoState["period"]) : null,
    members: rows(members, "pengurus"),
    news: rows(contohNews.map((item, index) => ({ ...item, featured: index === 0 })), "berita"),
    events: rows(contohEvents, "event"),
    documents: rows(contohDocuments, "dokumen"),
    galleries: rows(contohGalleries, "galeri"),
    programs: rows(contohPrograms.programs, "program"),
    roadmap: rows(contohPrograms.roadmap, "peta"),
    youngMembers: [],
    milestones: [],
    partners: [],
    faqs: rows(contohFaqs, "faq"),
    stats: [],
    messages: rows(contohMessages, "pesan"),
  };
}

// Naikkan angkanya bila data awal berubah, supaya simpanan lama di browser tidak dipakai.
const KUNCI = "pdpi-demo-data-2";

function muat(): DemoState {
  try {
    const tersimpan = sessionStorage.getItem(KUNCI);
    if (tersimpan) return JSON.parse(tersimpan) as DemoState;
  } catch {
    // Penyimpanan diblokir atau rusak: mulai dari data awal.
  }
  return dataAwal();
}

let state = muat();
const pendengar = new Set<() => void>();

function ganti(baru: DemoState, simpan = true) {
  state = baru;
  try {
    if (simpan) sessionStorage.setItem(KUNCI, JSON.stringify(state));
    else sessionStorage.removeItem(KUNCI);
  } catch {
    // Tanpa penyimpanan, perubahan bertahan sampai halaman dimuat ulang.
  }
  pendengar.forEach((beri) => beri());
}

export const getState = () => state;

export function useDemoState() {
  return useSyncExternalStore((beri) => {
    pendengar.add(beri);
    return () => pendengar.delete(beri);
  }, getState);
}

/** Menambah baris baru di depan, atau mengganti baris berkunci sama. */
export function saveRow<C extends Collection>(collection: C, row: DemoState[C][number]) {
  const lama = state[collection] as Row[];
  const ada = lama.some((item) => item.key === row.key);
  const baru = ada ? lama.map((item) => (item.key === row.key ? row : item)) : [row, ...lama];

  ganti({ ...state, [collection]: baru });
}

export function removeRow(collection: Collection, key: string) {
  ganti({ ...state, [collection]: (state[collection] as Row[]).filter((item) => item.key !== key) });
}

export function saveSettings(settings: Settings) {
  ganti({ ...state, settings });
}

export function resetState() {
  ganti(dataAwal(), false);
}
