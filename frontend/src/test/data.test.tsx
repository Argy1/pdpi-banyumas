import { cleanup, fireEvent, screen, waitFor } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Footer } from "@/components/pdpi/Footer";
import { Navbar } from "@/components/pdpi/Navbar";
import AdArtPage from "@/pages/AdArtPage";
import BeritaDetailPage from "@/pages/BeritaDetailPage";
import EventDetailPage from "@/pages/EventDetailPage";
import Index from "@/pages/Index";
import KontakPage from "@/pages/KontakPage";
import MarsPage from "@/pages/MarsPage";
import PengurusPage from "@/pages/PengurusPage";
import { documentItem, emptyHome, event, json, mockApi, news, paged, renderWithApp, settings } from "./fake-api";

beforeEach(() => {
  window.scrollTo = vi.fn();
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const hrefs = () => screen.queryAllByRole("link").map((link) => link.getAttribute("href"));

describe("pengaturan dari panel admin", () => {
  it("menyembunyikan keanggotaan dan media sosial bila tidak ada", async () => {
    mockApi();
    renderWithApp(
      <>
        <Navbar />
        <Footer />
      </>,
    );

    expect((await screen.findAllByText("Cabang Uji")).length).toBeGreaterThan(0);
    expect(screen.queryByText("Keanggotaan")).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Instagram" })).not.toBeInTheDocument();
  });

  it("tombol Masuk di header menuju halaman login admin dengan tautan biasa", async () => {
    mockApi();
    renderWithApp(<Navbar />);

    await screen.findAllByText("Cabang Uji");
    const masuk = screen.getAllByRole("link", { name: /Masuk/ });

    // Satu untuk layar lebar dan satu untuk tablet; keduanya keluar dari aplikasi React (bukan rute di dalamnya).
    expect(masuk.length).toBeGreaterThanOrEqual(2);
    for (const link of masuk) {
      expect(link).toHaveAttribute("href", "/login");
      expect(link).not.toHaveAttribute("target");
    }

    fireEvent.click(screen.getByRole("button", { name: "Buka menu" }));
    expect(await screen.findByRole("link", { name: "Masuk admin" })).toHaveAttribute("href", "/login");
  });

  it("menampilkan tautan dan kontak yang sudah diisi", async () => {
    mockApi({
      "/settings": {
        ...settings,
        membershipUrl: "https://anggota.example.test",
        email: "sekretariat@example.test",
        social: { ...settings.social, instagram: "https://instagram.example.test" },
      },
    });
    renderWithApp(
      <>
        <Navbar />
        <Footer />
      </>,
    );

    expect(await screen.findByRole("link", { name: "Instagram" })).toHaveAttribute("href", "https://instagram.example.test");
    expect(screen.getAllByRole("link", { name: "Keanggotaan" })[0]).toHaveAttribute("href", "https://anggota.example.test");
    expect(screen.getByRole("link", { name: "sekretariat@example.test" })).toHaveAttribute("href", "mailto:sekretariat@example.test");
  });
});

describe("beranda", () => {
  it("menyembunyikan bagian yang belum punya data", async () => {
    mockApi();
    const { container } = renderWithApp(<Index />);

    expect((await screen.findAllByText("Cabang Uji")).length).toBeGreaterThan(0);
    for (const id of ["galeri", "event", "berita", "pengurus", "tentang"]) {
      expect(container.querySelector(`section#${id}`)).toBeNull();
    }
    expect(screen.queryByText("Mitra dan Afiliasi")).not.toBeInTheDocument();
    expect(screen.queryByText("Cabang Uji dalam angka")).not.toBeInTheDocument();
  });

  it("menampilkan isi dari server dengan tautan ke halaman detail", async () => {
    mockApi({
      "/home": {
        ...emptyHome,
        events: [event("seminar", { registrationUrl: "https://daftar.example.test" })],
        news: [news("kabar")],
        stats: [{ label: "Pengurus Cabang", value: 22, suffix: null }],
      },
    });
    renderWithApp(<Index />);

    expect(await screen.findByText("Acara seminar")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Daftar Sekarang" })).toHaveAttribute("href", "https://daftar.example.test");
    expect(screen.getByRole("link", { name: "Berita kabar" })).toHaveAttribute("href", "/berita/kabar");
    expect(screen.getByText("Pengurus Cabang")).toBeInTheDocument();
  });
});

describe("formulir kontak", () => {
  function fill() {
    fireEvent.change(screen.getByRole("textbox", { name: "Nama lengkap" }), { target: { value: " Pengunjung " } });
    fireEvent.change(screen.getByRole("textbox", { name: "Email aktif" }), { target: { value: "p@example.test" } });
    fireEvent.click(screen.getByRole("button", { name: "Lanjut ke Langkah 2" }));
    fireEvent.change(screen.getByRole("textbox", { name: "Isi pesan" }), { target: { value: "Saya ingin bertanya tentang kegiatan." } });
    fireEvent.click(screen.getByRole("button", { name: "Kirim Pesan" }));
  }

  it("mengirim pesan ke server sebelum menyatakan berhasil", async () => {
    const api = mockApi({ "/contact": () => json({ sent: true }, 201) });
    renderWithApp(<KontakPage />, "/kontak?topic=dokumen");

    fill();

    expect(await screen.findByText("Pesan berhasil dikirim")).toBeInTheDocument();
    const [, init] = api.fetchMock.mock.calls.find(([input]) => String(input) === "/api/v1/contact")!;
    expect(init?.method).toBe("POST");
    expect(JSON.parse(String(init?.body))).toEqual({
      topic: "dokumen",
      name: "Pengunjung",
      email: "p@example.test",
      message: "Saya ingin bertanya tentang kegiatan.",
      website: "",
    });
  });

  it.each([
    [422, { message: "x", errors: { email: ["Email harus berupa alamat email yang valid."] } }, "Email harus berupa alamat email yang valid."],
    [429, { message: "Too Many Attempts." }, "Terlalu banyak pengiriman. Coba lagi dalam satu menit."],
    [500, { message: "Server Error" }, "Pesan belum terkirim. Periksa sambungan internet Anda, lalu coba lagi."],
  ])("tidak mengaku berhasil saat server menjawab %i", async (status, body, shown) => {
    mockApi({ "/contact": () => json(body, status) });
    renderWithApp(<KontakPage />);

    fill();

    expect(await screen.findByRole("alert")).toHaveTextContent(shown);
    expect(screen.queryByText("Pesan berhasil dikirim")).not.toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Isi pesan" })).toHaveValue("Saya ingin bertanya tentang kegiatan.");
  });
});

describe("unduhan hanya bila filenya ada", () => {
  it("AD/ART: memberi tahu bila belum diunggah", async () => {
    mockApi({ "/documents": { ...paged([documentItem(1, "Pedoman Surat Menyurat")]), facets: { types: [], years: [] }, stats: [] } });
    renderWithApp(<AdArtPage />);

    expect(await screen.findByText(/Berkas AD\/ART belum diunggah/)).toBeInTheDocument();
    expect(hrefs().filter((href) => href?.includes("download"))).toEqual([]);
  });

  it("AD/ART: menautkan berkas yang diunggah admin", async () => {
    mockApi({ "/documents": { ...paged([documentItem(7, "AD ART PDPI")]), facets: { types: [], years: [] }, stats: [] } });
    renderWithApp(<AdArtPage />);

    expect(await screen.findByRole("link", { name: /Unduh AD ART PDPI/ })).toHaveAttribute("href", "/api/v1/documents/7/download");
  });

  it("SK pengurus: tombol unduh mengikuti izin dari server", async () => {
    const period = {
      label: "2026-2029", startYear: 2026, endYear: 2029, decreeNumber: "01/UJI", decreeIssuer: null, decreeDate: null, decreeUrl: null, uniqueMembers: 1,
      members: [{ id: 1, name: "dr. Uji", position: "Ketua", division: "Pengurus Inti", photoUrl: null }],
    };
    mockApi({ "/management": { period, stats: [] } });
    renderWithApp(<PengurusPage />);

    expect(await screen.findByText("Nomor 01/UJI")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Unduh SK" })).not.toBeInTheDocument();
  });

  it("Mars: tanpa unggahan admin memakai rekaman bawaan web", async () => {
    mockApi();
    const { container } = renderWithApp(<MarsPage />);

    expect(await screen.findByRole("link", { name: /Lirik Teks/ })).toBeInTheDocument();
    expect(container.querySelector("audio")).toHaveAttribute("src", "/assets/mars-pdpi.mp3");
    expect(screen.getByRole("link", { name: /Audio/ })).toHaveAttribute("href", "/assets/mars-pdpi.mp3");
    expect(screen.getByText(/Aransemen: Tenno Ukaga/)).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Partitur/ })).not.toBeInTheDocument();
  });

  it("Mars: rekaman unggahan admin menggantikan yang bawaan", async () => {
    mockApi({ "/settings": { ...settings, mars: { audioUrl: "/storage/mars/baru.mp3", scoreUrl: "/storage/mars/partitur.pdf" } } });
    const { container } = renderWithApp(<MarsPage />);

    expect(await screen.findByRole("link", { name: /Partitur/ })).toHaveAttribute("href", "/storage/mars/partitur.pdf");
    expect(container.querySelector("audio")).toHaveAttribute("src", "/storage/mars/baru.mp3");
    expect(screen.queryByText(/Aransemen: Tenno Ukaga/)).not.toBeInTheDocument();
  });
});

describe("halaman detail", () => {
  const detail = (path: string, element: JSX.Element, url: string) =>
    renderWithApp(
      <Routes>
        <Route path={path} element={element} />
      </Routes>,
      url,
    );

  it("menampilkan isi berita dan judul tab", async () => {
    mockApi({ "/news/kabar": { ...news("kabar"), bodyHtml: "<h2>Subjudul</h2><p>Isi lengkap.</p>" } });
    detail("/berita/:slug", <BeritaDetailPage />, "/berita/kabar");

    expect(await screen.findByRole("heading", { name: "Subjudul" })).toBeInTheDocument();
    expect(screen.getByText("Isi lengkap.")).toBeInTheDocument();
    await waitFor(() => expect(document.title).toBe("Berita kabar | Cabang Uji"));
  });

  it("berita yang tidak ada menampilkan halaman 404", async () => {
    mockApi();
    detail("/berita/:slug", <BeritaDetailPage />, "/berita/hilang");

    expect(await screen.findByRole("heading", { name: "Halaman tidak ditemukan" })).toBeInTheDocument();
  });

  it("acara yang sudah lewat ditandai selesai tanpa tombol daftar", async () => {
    mockApi({ "/events/lalu": event("lalu", { hasEnded: true, registrationStatus: "closed", description: "Keterangan acara." }) });
    detail("/event/:slug", <EventDetailPage />, "/event/lalu");

    expect(await screen.findByText("Selesai")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Daftar Sekarang" })).not.toBeInTheDocument();
  });

  it("gangguan server memberi tombol coba lagi", async () => {
    let fail = true;
    mockApi({ "/news/kabar": () => (fail ? json({ message: "Server Error" }, 500) : json({ ...news("kabar"), bodyHtml: "<p>Pulih.</p>" })) });
    detail("/berita/:slug", <BeritaDetailPage />, "/berita/kabar");

    const retry = await screen.findByRole("button", { name: "Coba lagi" });
    fail = false;
    fireEvent.click(retry);

    expect(await screen.findByText("Pulih.")).toBeInTheDocument();
  });
});
