/* eslint-disable react-refresh/only-export-components -- berkas bantu test */
// API tiruan untuk test: tidak ada permintaan jaringan sungguhan.
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { vi } from "vitest";
import type { DocumentItem, EventItem, HomeData, ManagementData, NewsItem, Settings } from "@/lib/api";

export const settings: Settings = {
  name: "Cabang Uji",
  shortName: null,
  englishName: null,
  tagline: null,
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
  directoryUrl: null,
  hero: { imageUrl: null, title: null, subtitle: null, credit: null },
  logoUrl: null,
  chairman: { name: null, photoUrl: null, greetingTitle: null, greeting: null, quote: null, popupText: null },
  history: null,
  vision: null,
  mission: [],
  mars: { audioUrl: null, scoreUrl: null },
};

export const emptyHome: HomeData = { stats: [], events: [], news: [], documents: [], galleries: [], partners: [] };

export const noManagement: ManagementData = { period: null, stats: [] };

export const news = (slug: string): NewsItem => ({
  slug,
  title: `Berita ${slug}`,
  category: "ilmiah",
  categoryLabel: "Ilmiah",
  excerpt: "Ringkasan",
  coverUrl: null,
  author: null,
  publishedAt: "2026-11-01T08:00:00+07:00",
});

export const event = (slug: string, extra: Partial<EventItem> = {}): EventItem => ({
  slug,
  title: `Acara ${slug}`,
  category: "ilmiah",
  categoryLabel: "Ilmiah",
  format: "offline",
  formatLabel: "Offline",
  city: "Purwokerto",
  venue: null,
  startsAt: "2027-01-10T08:00:00+07:00",
  endsAt: null,
  quota: null,
  skp: null,
  posterUrl: null,
  hasEnded: false,
  registrationStatus: "open",
  registrationLabel: "Dibuka",
  registrationUrl: null,
  ...extra,
});

export const documentItem = (id: number, title: string): DocumentItem => ({
  id,
  title,
  category: "tata-kelola",
  categoryLabel: "Tata Kelola",
  fileType: "pdf",
  fileSize: 2048,
  version: null,
  date: "2026-01-01",
  downloadUrl: `/api/v1/documents/${id}/download`,
});

export const paged = <T,>(data: T[], lastPage = 1) => ({ data, meta: { total: data.length * lastPage, page: 1, lastPage } });

/** Jawaban tiap alamat (tanpa /api/v1). Fungsi boleh mengembalikan Response sendiri. */
export type Routes = Record<string, unknown>;

const defaults: Routes = {
  "/settings": settings,
  "/home": emptyHome,
  "/management": noManagement,
  "/programs": { programs: [], roadmap: [] },
  "/young-members": [],
  "/milestones": [],
  "/faqs": [],
  "/galleries": [],
  "/events": { ...paged([]), facets: { cities: [] }, stats: [] },
  "/news": { ...paged([]), featured: null, stats: [] },
  "/documents": { ...paged([]), facets: { types: [], years: [] }, stats: [] },
};

export const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

export function mockApi(routes: Routes = {}) {
  const table = { ...defaults, ...routes };
  const fetchMock = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const path = new URL(String(input), "http://uji.test").pathname.replace("/api/v1", "");
    if (path.startsWith("/stats/") && !(path in table)) return json([]);
    const answer = table[path];
    if (answer === undefined) return json({ message: "Tidak ada" }, 404);
    return typeof answer === "function" ? (answer as (init?: RequestInit) => Response)(init) : json(answer);
  });
  vi.stubGlobal("fetch", fetchMock);

  return {
    /** Alamat lengkap beserta parameternya, sesuai urutan dipanggil. */
    calls: () => fetchMock.mock.calls.map(([input]) => String(input)),
    fetchMock,
  };
}

export const location = { path: "", search: "" };

function LocationProbe() {
  const current = useLocation();
  location.path = current.pathname;
  location.search = current.search;
  return null;
}

export function renderWithApp(ui: ReactNode, url = "/") {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });

  const view = render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={[url]}>
        {ui}
        <LocationProbe />
      </MemoryRouter>
    </QueryClientProvider>,
  );

  return { ...view, client };
}
