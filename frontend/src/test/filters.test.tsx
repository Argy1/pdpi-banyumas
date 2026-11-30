import { cleanup, fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import BeritaPage from "@/pages/BeritaPage";
import DokumenPage from "@/pages/DokumenPage";
import EventPage from "@/pages/EventPage";
import { documentItem, event, location, mockApi, news, paged, renderWithApp } from "./fake-api";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const cases = [
  {
    name: "Berita",
    Page: BeritaPage,
    path: "/news",
    category: "ilmiah",
    routes: { "/news": { ...paged([news("satu")], 3), featured: null, stats: [] } },
  },
  {
    name: "Event",
    Page: EventPage,
    path: "/events",
    category: "pelatihan",
    routes: { "/events": { ...paged([event("satu")], 3), facets: { cities: ["Purwokerto"] }, stats: [] } },
  },
  {
    name: "Dokumen",
    Page: DokumenPage,
    path: "/documents",
    category: "klinis",
    routes: { "/documents": { ...paged([documentItem(1, "Pedoman")], 3), facets: { types: ["pdf"], years: ["2026"] }, stats: [] } },
  },
];

describe.each(cases)("halaman $name", ({ Page, path, category, routes }) => {
  async function open(url = "/") {
    const api = mockApi(routes);
    const view = renderWithApp(<Page />, url);
    await screen.findByRole("button", { name: "Berikutnya" });
    const main = view.container.querySelector("main")!;
    const lastRequest = () => api.calls().filter((call) => call.startsWith(`/api/v1${path}`)).at(-1)!;
    return {
      input: () => main.querySelector("input")!,
      select: (name: string) => screen.getByRole("combobox", { name }) as HTMLSelectElement,
      lastRequest,
    };
  }

  it("mengirim kata pencarian ke server setelah pengetikan berhenti", async () => {
    const page = await open();

    fireEvent.change(page.input(), { target: { value: "paru" } });

    expect(page.input().value).toBe("paru");
    await waitFor(() => expect(location.search).toContain("q=paru"));
    await waitFor(() => expect(page.lastRequest()).toContain("q=paru"));
  });

  it("mengirim filter kategori ke server", async () => {
    const page = await open();

    fireEvent.change(page.select("Kategori"), { target: { value: category } });

    expect(page.select("Kategori").value).toBe(category);
    expect(location.search).toContain(`category=${category}`);
    await waitFor(() => expect(page.lastRequest()).toContain(`category=${category}`));
  });

  it("kembali ke halaman 1 saat pencarian berubah", async () => {
    const page = await open("/?page=2&sort=oldest");

    fireEvent.change(page.input(), { target: { value: "paru" } });

    await waitFor(() => expect(location.search).toContain("q=paru"));
    expect(location.search).not.toContain("page=");
    expect(location.search).toContain("sort=oldest");
  });

  it("mengosongkan semua parameter saat direset", async () => {
    const page = await open("/?q=paru&sort=oldest");

    fireEvent.click(screen.getByRole("button", { name: "Reset Filter" }));

    expect(location.search).toBe("");
    await waitFor(() => expect(page.input().value).toBe(""));
  });

  it("meminta halaman berikutnya", async () => {
    const page = await open();

    fireEvent.click(screen.getByRole("button", { name: "Berikutnya" }));

    expect(location.search).toContain("page=2");
    await waitFor(() => expect(page.lastRequest()).toContain("page=2"));
  });
});
