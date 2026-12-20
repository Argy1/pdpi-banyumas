import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "@/App";
import { Footer } from "@/components/pdpi/Footer";
import { LanjutBaca } from "@/components/pdpi/LanjutBaca";
import { Navbar } from "@/components/pdpi/Navbar";
import { TabHalaman } from "@/components/pdpi/TabHalaman";
import { alur } from "@/lib/alur";
import BeritaDetailPage from "@/pages/BeritaDetailPage";
import { location, mockApi, news, paged, renderWithApp } from "./fake-api";

beforeEach(() => {
  window.scrollTo = vi.fn();
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const href = (name: string | RegExp) => screen.getByRole("link", { name }).getAttribute("href");

describe("urutan baca", () => {
  it("tiap halaman menawarkan halaman sesudah dan sebelumnya", () => {
    renderWithApp(<LanjutBaca />, "/tentang/sejarah");

    expect(href("Selanjutnya: Visi dan Misi")).toBe("/tentang/visi-misi");
    expect(href("Sebelumnya: Tentang")).toBe("/tentang");
  });

  it("beranda hanya maju, halaman terakhir kembali ke awal, halaman isi tidak ikut urutan", () => {
    const awal = renderWithApp(<LanjutBaca />, "/");
    expect(href("Selanjutnya: Tentang")).toBe("/tentang");
    expect(screen.queryByRole("link", { name: /Sebelumnya/ })).not.toBeInTheDocument();
    awal.unmount();

    const akhir = renderWithApp(<LanjutBaca />, "/kontak");
    expect(href("Kembali ke Beranda")).toBe("/");
    expect(href("Sebelumnya: Dokumen")).toBe("/dokumen");
    akhir.unmount();

    const isi = renderWithApp(<LanjutBaca />, "/berita/kabar");
    expect(isi.container.querySelector("nav")).toBeNull();
  });

  it("alamat lain untuk halaman yang sama ikut urutan", () => {
    renderWithApp(<LanjutBaca />, "/tentang/mars");

    expect(href("Selanjutnya: Agenda")).toBe("/event");
  });

  it("bisa dibaca dari beranda sampai kembali lagi tanpa satu pun halaman hilang", async () => {
    mockApi();
    window.history.pushState({}, "", "/");
    render(<App />);

    for (const [nomor, halaman] of alur.entries()) {
      const berikut = alur[(nomor + 1) % alur.length];
      const nama = nomor === alur.length - 1 ? "Kembali ke Beranda" : `Selanjutnya: ${berikut.judul}`;
      expect(window.location.pathname, halaman.judul).toBe(halaman.to);
      fireEvent.click(await screen.findByRole("link", { name: nama }));
      expect(screen.queryByRole("heading", { name: "Halaman tidak ditemukan" })).not.toBeInTheDocument();
    }
    expect(window.location.pathname).toBe("/");
  });
});

describe("tab halaman sebidang", () => {
  it("menampilkan delapan halaman Profil dengan yang dibuka ditandai", () => {
    renderWithApp(<TabHalaman />, "/program");

    const tab = within(screen.getByRole("navigation", { name: "Halaman Profil" }));
    expect(tab.getAllByRole("link")).toHaveLength(8);
    expect(tab.getByRole("link", { name: "Program Kerja" })).toHaveAttribute("aria-current", "page");

    fireEvent.click(tab.getByRole("link", { name: "Pengurus" }));
    expect(location.path).toBe("/pengurus");
  });

  it("Berita berpasangan dengan Galeri, dan halaman lain tidak bertab", () => {
    const berita = renderWithApp(<TabHalaman />, "/galeri");
    expect(within(screen.getByRole("navigation", { name: "Halaman Berita" })).getAllByRole("link")).toHaveLength(2);
    berita.unmount();

    const agenda = renderWithApp(<TabHalaman />, "/event");
    expect(agenda.container.querySelector("nav")).toBeNull();
  });
});

describe("menu yang dirampingkan", () => {
  it("Beranda dan Pengurus tidak di deretan atas, tetapi tetap bisa dicapai", async () => {
    mockApi();
    renderWithApp(
      <>
        <Navbar />
        <Footer />
      </>,
    );

    const atas = within(screen.getByRole("navigation", { name: "Menu utama" }));
    const teratas = atas.getAllByRole("listitem").filter((butir) => butir.parentElement?.parentElement?.tagName === "NAV");
    expect(teratas.map((butir) => butir.querySelector("a")?.textContent)).toEqual(["Agenda", "Dokumen", "Berita", "Profil", "Kontak"]);
    expect(atas.getByRole("link", { name: "Pengurus" })).toHaveAttribute("href", "/pengurus");

    const peta = within(screen.getByRole("navigation", { name: "Peta halaman" }));
    expect(peta.getByRole("link", { name: "Beranda" })).toHaveAttribute("href", "/");
    expect(peta.getByRole("link", { name: "Pengurus" })).toHaveAttribute("href", "/pengurus");
  });
});

describe("halaman satu berita", () => {
  it("menawarkan berita lain, tanpa berita yang sedang dibaca", async () => {
    mockApi({
      "/news/kabar": { ...news("kabar"), bodyHtml: "<p>Isi.</p>" },
      "/news": { ...paged([news("kabar"), news("dua"), news("tiga"), news("empat"), news("lima")]), featured: null, stats: [] },
    });
    renderWithApp(
      <Routes>
        <Route path="/berita/:slug" element={<BeritaDetailPage />} />
      </Routes>,
      "/berita/kabar",
    );

    const lain = within(await screen.findByRole("region", { name: "Berita lainnya" }));
    expect(lain.getAllByRole("listitem")).toHaveLength(3);
    expect(lain.queryByText("Berita kabar")).not.toBeInTheDocument();
  });
});
