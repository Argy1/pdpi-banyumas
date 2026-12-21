import { act, cleanup, fireEvent, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Navbar } from "@/components/pdpi/Navbar";
import { SliderBeranda } from "@/components/pdpi/SliderBeranda";
import type { EventItem, Slide } from "@/lib/api";
import { emptyHome, event, mockApi, news, renderWithApp } from "./fake-api";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

type Ubahan = Partial<Omit<Slide, "kind">>;

/** Slide dari berita: foto kegiatan yang memenuhi bingkai. */
const slide = (id: number, extra: Ubahan = {}): Slide => ({
  id: `berita-${id}`,
  title: `Slide ${id}`,
  imageUrl: `/storage/news/${id}.jpg`,
  mobileImageUrl: null,
  url: `/berita/kabar-${id}`,
  showWhole: false,
  showTitle: true,
  ...extra,
  kind: "berita",
  news: news(`kabar-${id}`),
});

/** Slide dari agenda: poster yang ditampilkan utuh. */
const poster = (acara: Partial<EventItem> = {}, extra: Ubahan = {}): Slide => ({
  id: "agenda-1",
  title: "Workshop",
  imageUrl: "/storage/events/poster.jpg",
  mobileImageUrl: null,
  url: "/event/workshop",
  showWhole: true,
  showTitle: true,
  ...extra,
  kind: "agenda",
  event: event("workshop", { skp: 4, ...acara }),
});

const beranda = (slides: Slide[]) => mockApi({ "/home": { ...emptyHome, slides } });

/** Nomor slide yang sedang tampil, dibaca dari yang tidak disembunyikan. */
const tampil = () => screen.getByRole("group").getAttribute("aria-label");

describe("slider beranda", () => {
  it("gambar yang sudah bertulisan tampil tanpa judul, dan menekannya membuka halamannya", async () => {
    beranda([slide(1, { mobileImageUrl: "/storage/news/1-hp.jpg", showTitle: false })]);
    const { container } = renderWithApp(<SliderBeranda />);

    expect(await screen.findByRole("img", { name: "Slide 1" })).toHaveAttribute("src", "/storage/news/1.jpg");
    expect(container.querySelector("source")).toHaveAttribute("srcset", "/storage/news/1-hp.jpg");
    expect(screen.getByRole("link", { name: "Slide 1" })).toHaveAttribute("href", "/berita/kabar-1");
    expect(screen.getByRole("link", { name: "Slide 1" })).toHaveAttribute("tabindex", "0");
    // Judul halaman tetap ada untuk pembaca layar dan mesin pencari, tetapi tidak terlihat.
    expect(screen.getByRole("heading", { level: 1 })).toHaveClass("sr-only");
    expect(screen.queryByRole("link", { name: "Baca berita" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Slide berikutnya" })).not.toBeInTheDocument();
  });

  it("slide agenda menulis judul, waktu, tempat, serta tombol daftar dan rincian", async () => {
    beranda([poster({ registrationUrl: "https://daftar.example.test" })]);
    const { container } = renderWithApp(<SliderBeranda />);

    expect(await screen.findByText("Workshop")).toBeInTheDocument();
    expect(screen.getByText(/10 Januari 2027, 08\.00 WIB · Purwokerto/)).toHaveTextContent("4 SKP");
    expect(screen.getByRole("link", { name: "Daftar Sekarang" })).toHaveAttribute("href", "https://daftar.example.test");
    expect(screen.getByRole("link", { name: "Lihat rincian" })).toHaveAttribute("href", "/event/workshop");
    // Gambarnya sendiri tidak dibacakan ulang, dan tautan gambar bukan tujuan papan ketik.
    expect(container.querySelector('a img')).toHaveAttribute("alt", "");
    expect(screen.getByRole("link", { name: "Workshop" })).toHaveAttribute("tabindex", "-1");
  });

  it("tanpa pendaftaran terbuka hanya ada tombol rincian, dan slide berita menuju beritanya", async () => {
    beranda([poster()]);
    const { unmount } = renderWithApp(<SliderBeranda />);

    expect(await screen.findByRole("link", { name: "Lihat rincian" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Daftar Sekarang" })).not.toBeInTheDocument();
    unmount();

    beranda([slide(1)]);
    renderWithApp(<SliderBeranda />);
    expect(await screen.findByRole("link", { name: "Baca berita" })).toHaveAttribute("href", "/berita/kabar-1");
    expect(screen.getByText("Ilmiah · 1 November 2026")).toBeInTheDocument();
  });

  it("poster tanpa judul tetap menawarkan pendaftaran", async () => {
    beranda([poster({ registrationUrl: "https://daftar.example.test" }, { showTitle: false })]);
    renderWithApp(<SliderBeranda />);

    expect(await screen.findByRole("link", { name: "Daftar Sekarang" })).toBeInTheDocument();
    expect(screen.queryByText("Workshop")).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Lihat rincian" })).not.toBeInTheDocument();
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

  it("melewati slide bentuk lama selama backend belum diperbarui", async () => {
    beranda([{ id: 1, title: "Lama", imageUrl: "/storage/slides/1.jpg" } as unknown as Slide]);
    renderWithApp(<SliderBeranda />);

    expect(await screen.findByRole("heading", { level: 1 })).toBeInTheDocument();
    await vi.waitFor(() => expect(screen.queryByRole("region", { name: "Sorotan" })).not.toBeInTheDocument());
    expect(screen.queryByText("Lama")).not.toBeInTheDocument();
  });

  it("memakai foto bawaan selama belum ada slide", async () => {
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
