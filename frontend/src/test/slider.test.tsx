import { act, cleanup, fireEvent, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Navbar } from "@/components/pdpi/Navbar";
import { SliderBeranda } from "@/components/pdpi/SliderBeranda";
import type { Slide } from "@/lib/api";
import { emptyHome, mockApi, renderWithApp } from "./fake-api";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

const slide = (id: number, extra: Partial<Slide> = {}): Slide => ({
  id,
  title: `Slide ${id}`,
  imageUrl: `/storage/slides/${id}.jpg`,
  mobileImageUrl: null,
  linkUrl: null,
  showWhole: false,
  showTitle: true,
  ...extra,
});

const beranda = (slides: Slide[]) => mockApi({ "/home": { ...emptyHome, slides } });

/** Nomor slide yang sedang tampil, dibaca dari yang tidak disembunyikan. */
const tampil = () => screen.getByRole("group").getAttribute("aria-label");

describe("slider beranda", () => {
  it("menampilkan gambar dari admin tanpa tulisan nama cabang di atasnya", async () => {
    beranda([slide(1, { mobileImageUrl: "/storage/slides/1-hp.jpg", linkUrl: "/event", showTitle: false })]);
    const { container } = renderWithApp(<SliderBeranda />);

    expect(await screen.findByRole("img", { name: "Slide 1" })).toHaveAttribute("src", "/storage/slides/1.jpg");
    expect(container.querySelector("source")).toHaveAttribute("srcset", "/storage/slides/1-hp.jpg");
    expect(screen.getByRole("link", { name: "Slide 1" })).toHaveAttribute("href", "/event");
    // Judul halaman tetap ada untuk pembaca layar dan mesin pencari, tetapi tidak terlihat.
    expect(screen.getByRole("heading", { level: 1 })).toHaveClass("sr-only");
    expect(screen.queryByRole("link", { name: /Lihat Agenda|Cari Dokter/ })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Slide berikutnya" })).not.toBeInTheDocument();
  });

  it("menulis judul, teks pendamping, dan tombol di atas gambar", async () => {
    beranda([slide(1, { subtitle: "Daftar sekarang.", linkUrl: "/event", buttonLabel: "Lihat acara" })]);
    const { container } = renderWithApp(<SliderBeranda />);

    expect(await screen.findByText("Slide 1")).toBeInTheDocument();
    expect(screen.getByText("Daftar sekarang.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Lihat acara" })).toHaveAttribute("href", "/event");
    // Gambarnya sendiri tidak dibacakan ulang, dan tautan gambar bukan tujuan papan ketik.
    expect(container.querySelector("img")).toHaveAttribute("alt", "");
    expect(screen.getByRole("link", { name: "Slide 1" })).toHaveAttribute("tabindex", "-1");
  });

  it("tanpa tulisan di atas gambar bila saklarnya dimatikan, dan tombol butuh tautan", async () => {
    beranda([slide(1, { showTitle: false, subtitle: "Tersembunyi", buttonLabel: "Tombol" })]);
    renderWithApp(<SliderBeranda />);

    expect(await screen.findByRole("img", { name: "Slide 1" })).toBeInTheDocument();
    expect(screen.queryByText("Tersembunyi")).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Tombol" })).not.toBeInTheDocument();
  });

  it("tetap berpindah sendiri bagi pengunjung yang mematikan animasi", async () => {
    vi.stubGlobal("matchMedia", (query: string) => ({ matches: query.includes("reduce"), media: query, addEventListener() {}, removeEventListener() {} }));
    beranda([slide(1), slide(2)]);
    renderWithApp(<SliderBeranda />);
    await screen.findByRole("button", { name: "Jeda slide" });
    vi.useFakeTimers();
    // Penghitung waktu dipasang ulang dengan jam tiruan.
    fireEvent.click(screen.getByRole("button", { name: "Lihat slide 2" }));

    act(() => vi.advanceTimersByTime(6000));
    expect(tampil()).toBe("1 dari 2");
  });

  it("digeser dengan tombol, titik, dan jari", async () => {
    beranda([slide(1), slide(2), slide(3)]);
    renderWithApp(<SliderBeranda />);
    await screen.findByRole("button", { name: "Slide berikutnya" });
    expect(tampil()).toBe("1 dari 3");

    fireEvent.click(screen.getByRole("button", { name: "Slide sebelumnya" }));
    expect(tampil()).toBe("3 dari 3");
    fireEvent.click(screen.getByRole("button", { name: "Slide berikutnya" }));
    expect(tampil()).toBe("1 dari 3");
    fireEvent.click(screen.getByRole("button", { name: "Lihat slide 2" }));
    expect(tampil()).toBe("2 dari 3");

    const bingkai = screen.getByRole("region", { name: "Sorotan" });
    fireEvent.touchStart(bingkai, { touches: [{ clientX: 300, clientY: 100 }] });
    fireEvent.touchEnd(bingkai, { changedTouches: [{ clientX: 100, clientY: 110 }] });
    expect(tampil()).toBe("3 dari 3");
  });

  it("berpindah sendiri dan berhenti saat dijeda", async () => {
    beranda([slide(1), slide(2)]);
    renderWithApp(<SliderBeranda />);
    await screen.findByRole("button", { name: "Jeda slide" });
    vi.useFakeTimers();
    // Penghitung waktu dipasang ulang dengan jam tiruan.
    fireEvent.click(screen.getByRole("button", { name: "Lihat slide 2" }));

    act(() => vi.advanceTimersByTime(6000));
    expect(tampil()).toBe("1 dari 2");

    fireEvent.click(screen.getByRole("button", { name: "Jeda slide" }));
    act(() => vi.advanceTimersByTime(30000));
    expect(tampil()).toBe("1 dari 2");
  });

  it("memakai foto bawaan selama admin belum mengisi slide", async () => {
    beranda([]);
    const { container } = renderWithApp(<SliderBeranda />);

    expect(await screen.findByRole("heading", { level: 1 })).toBeInTheDocument();
    await vi.waitFor(() => expect(container.querySelector("picture img")).not.toBeNull());
    expect(screen.queryByRole("region", { name: "Sorotan" })).not.toBeInTheDocument();
  });

  it("menu di beranda berbidang penuh supaya gambar tidak tertutup", async () => {
    mockApi();
    const { container, unmount } = renderWithApp(<Navbar />, "/");
    expect(container.querySelector("header")).toHaveClass("bg-malam");
    unmount();

    const lain = renderWithApp(<Navbar />, "/event");
    expect(lain.container.querySelector("header")).not.toHaveClass("bg-malam");
  });
});
