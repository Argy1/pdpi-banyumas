import { cleanup, fireEvent, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Index from "@/pages/Index";
import { alamatCari } from "@/lib/direktori";
import { mockApi, renderWithApp, settings } from "./fake-api";

const DIREKTORI = "https://www.direktoripdpi.com/anggota?pd=Cabang+Banyumas";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("alamat pencarian direktori", () => {
  it("menambahkan nama tanpa menghilangkan saringan cabang", () => {
    expect(alamatCari(DIREKTORI, "  Sri Wahyuni ")).toBe("https://www.direktoripdpi.com/anggota?pd=Cabang+Banyumas&q=Sri+Wahyuni");
  });

  it("tanpa nama membuka daftar cabang apa adanya", () => {
    expect(alamatCari(DIREKTORI, "   ")).toBe(DIREKTORI);
  });
});

describe("direktori di beranda", () => {
  it("membuka direktori di tab baru dengan nama yang diketik", async () => {
    const open = vi.fn();
    vi.stubGlobal("open", open);
    mockApi({ "/settings": { ...settings, directoryUrl: DIREKTORI } });
    renderWithApp(<Index />);

    fireEvent.change(await screen.findByRole("textbox", { name: "Nama dokter" }), { target: { value: "wati" } });
    fireEvent.click(screen.getByRole("button", { name: "Cari" }));

    expect(open).toHaveBeenCalledWith(`${DIREKTORI}&q=wati`, "_blank", "noopener,noreferrer");
    expect(screen.getByRole("link", { name: "Direktori Anggota" })).toHaveAttribute("href", DIREKTORI);
    expect(screen.getByRole("link", { name: "Cari Dokter Paru" })).toHaveAttribute("href", DIREKTORI);
    expect(screen.getByRole("link", { name: "Lihat semua anggota cabang" })).toHaveAttribute("href", DIREKTORI);
  });

  it("semua jalan ke direktori hilang bila alamatnya dikosongkan admin", async () => {
    mockApi();
    renderWithApp(<Index />);

    expect((await screen.findAllByText("Cabang Uji")).length).toBeGreaterThan(0);
    expect(screen.queryByRole("textbox", { name: "Nama dokter" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Direktori|Cari Dokter/ })).not.toBeInTheDocument();
  });
});

describe("foto beranda", () => {
  it("foto bawaan menampilkan nama pemotretnya", async () => {
    mockApi();
    renderWithApp(<Index />);

    expect(await screen.findByText(/oleh Tyo Satriany/)).toBeInTheDocument();
  });

  it("foto unggahan admin menggantikan foto dan kredit bawaan", async () => {
    mockApi({
      "/settings": { ...settings, hero: { imageUrl: "/storage/hero/baru.jpg", title: "Judul dari admin", subtitle: null, credit: "Pemotret Uji" } },
    });
    const { container } = renderWithApp(<Index />);

    expect(await screen.findByRole("heading", { level: 1, name: "Judul dari admin" })).toBeInTheDocument();
    expect(container.querySelector('img[src="/storage/hero/baru.jpg"]')).not.toBeNull();
    expect(screen.getByText("Foto: Pemotret Uji")).toBeInTheDocument();
    expect(screen.queryByText(/Tyo Satriany/)).not.toBeInTheDocument();
  });
});
