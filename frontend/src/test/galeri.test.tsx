import { cleanup, fireEvent, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { GalleryItem } from "@/lib/api";
import GaleriPage from "@/pages/GaleriPage";
import { mockApi, renderWithApp } from "./fake-api";

beforeEach(() => {
  window.scrollTo = vi.fn();
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const album = (id: number, title: string, photos: string[]): GalleryItem => ({
  id,
  title,
  category: null,
  imageUrl: photos[0],
  photos,
  takenOn: null,
});

describe("galeri berupa album", () => {
  it("menandai jumlah foto hanya pada album berisi lebih dari satu foto", async () => {
    mockApi({ "/galleries": [album(1, "Seminar", ["/a.jpg", "/b.jpg", "/c.jpg"]), album(2, "Satu foto", ["/z.jpg"])] });
    renderWithApp(<GaleriPage />);

    expect(await screen.findByText("3 foto")).toBeInTheDocument();
    expect(screen.queryByText("1 foto")).not.toBeInTheDocument();
  });

  it("membuka album dan berpindah foto dengan tombol dan papan tik", async () => {
    mockApi({ "/galleries": [album(1, "Seminar", ["/a.jpg", "/b.jpg", "/c.jpg"])] });
    renderWithApp(<GaleriPage />);

    fireEvent.click(await screen.findByRole("button", { name: /Seminar/ }));
    const dialog = await screen.findByRole("dialog");
    const foto = () => within(dialog).getByRole("img", { name: /Seminar, foto/ });

    expect(foto()).toHaveAttribute("src", "/a.jpg");
    expect(within(dialog).getByText(/Foto 1 dari 3/)).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole("button", { name: "Foto berikutnya" }));
    expect(foto()).toHaveAttribute("src", "/b.jpg");

    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(foto()).toHaveAttribute("src", "/c.jpg");

    // Setelah foto terakhir kembali ke foto pertama.
    fireEvent.click(within(dialog).getByRole("button", { name: "Foto berikutnya" }));
    expect(foto()).toHaveAttribute("src", "/a.jpg");

    fireEvent.click(within(dialog).getByRole("button", { name: "Lihat foto 3" }));
    expect(foto()).toHaveAttribute("src", "/c.jpg");
  });

  it("album satu foto tidak punya tombol pindah foto", async () => {
    mockApi({ "/galleries": [album(1, "Satu foto", ["/z.jpg"])] });
    renderWithApp(<GaleriPage />);

    fireEvent.click(await screen.findByRole("button", { name: /Satu foto/ }));
    const dialog = await screen.findByRole("dialog");

    expect(within(dialog).getByRole("img", { name: "Satu foto" })).toHaveAttribute("src", "/z.jpg");
    expect(within(dialog).queryByRole("button", { name: "Foto berikutnya" })).not.toBeInTheDocument();
  });
});
