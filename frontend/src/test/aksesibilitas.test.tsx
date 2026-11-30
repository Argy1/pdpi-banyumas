import { cleanup, fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import BeritaPage from "@/pages/BeritaPage";
import DokumenPage from "@/pages/DokumenPage";
import EventPage from "@/pages/EventPage";
import KontakPage from "@/pages/KontakPage";
import PengurusPage from "@/pages/PengurusPage";
import ProgramPage from "@/pages/ProgramPage";
import { mockApi, renderWithApp } from "./fake-api";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function unlabelled(container: HTMLElement) {
  return [...container.querySelectorAll<HTMLInputElement>("input, select, textarea")]
    .filter((field) => !field.getAttribute("aria-label") && !field.labels?.length)
    .map((field) => field.outerHTML.slice(0, 80));
}

const withData = {
  "/management": {
    stats: [],
    period: {
      label: "2026-2029", startYear: 2026, endYear: 2029, decreeNumber: null, decreeIssuer: null, decreeDate: null, decreeUrl: null, uniqueMembers: 1,
      members: [{ id: 1, name: "dr. Uji", position: "Ketua", division: "Pengurus Inti", photoUrl: null }],
    },
  },
  "/programs": {
    roadmap: [],
    programs: [{ id: 1, title: "Program Uji", pillar: "Ilmiah", status: "berjalan", statusLabel: "Berjalan", output: null, outcome: null, beneficiary: null }],
  },
};

const pages = [BeritaPage, DokumenPage, EventPage, KontakPage, PengurusPage, ProgramPage];

describe("label kolom isian", () => {
  it.each(pages.map((Page) => [Page.name, Page] as const))("%s: semua kolom punya nama", async (_, Page) => {
    mockApi(withData);
    const { container, client } = renderWithApp(<Page />);

    // Menunggu sampai kolom isian yang bergantung pada data ikut tampil.
    await waitFor(() => {
      expect(client.isFetching()).toBe(0);
      expect(container.querySelector("main input")).not.toBeNull();
    });

    expect(unlabelled(container)).toEqual([]);
  });

  it("langkah kedua formulir kontak juga berlabel", async () => {
    mockApi();
    const { container, client } = renderWithApp(<KontakPage />);
    await waitFor(() => expect(client.isFetching()).toBe(0));

    fireEvent.change(screen.getByRole("textbox", { name: "Nama lengkap" }), { target: { value: "Pengunjung" } });
    fireEvent.change(screen.getByRole("textbox", { name: "Email aktif" }), { target: { value: "p@example.test" } });
    fireEvent.click(screen.getByRole("button", { name: "Langkah 2" }));

    expect(container.querySelector("textarea")).not.toBeNull();
    expect(unlabelled(container)).toEqual([]);
  });
});
