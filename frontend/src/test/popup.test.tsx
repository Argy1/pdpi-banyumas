import { fireEvent, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PopupSambutan } from "@/components/pdpi/PopupSambutan";
import type { Settings } from "@/lib/api";
import { location, mockApi, renderWithApp, settings } from "./fake-api";

const ketua = (extra: Partial<Settings["chairman"]>): Settings => ({
  ...settings,
  chairman: { ...settings.chairman, name: "dr. Ketua Uji", popupText: "Salam sehat.\nSelamat datang.", ...extra },
});

describe("popup sambutan", () => {
  it("menampilkan teks dari admin beserta nama ketua, lalu bisa ditutup", async () => {
    mockApi({ "/settings": ketua({}) });
    renderWithApp(<PopupSambutan />);

    expect(await screen.findByRole("dialog", { name: "Selamat datang di Cabang Uji" })).toBeInTheDocument();
    expect(screen.getByText("Salam sehat.")).toBeInTheDocument();
    expect(screen.getByText("Selamat datang.")).toBeInTheDocument();
    expect(screen.getByText("dr. Ketua Uji")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Baca sambutan lengkap/ })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Masuk ke beranda" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("tidak muncul bila teks popup kosong", async () => {
    const api = mockApi({ "/settings": ketua({ popupText: null }) });
    const { client } = renderWithApp(<PopupSambutan />);

    await waitFor(() => expect(api.fetchMock).toHaveBeenCalled());
    await waitFor(() => expect(client.isFetching()).toBe(0));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("memakai judul dari admin dan menautkan sambutan lengkap", async () => {
    mockApi({ "/settings": ketua({ greetingTitle: "Salam dari ketua", greeting: "Sambutan panjang." }) });
    renderWithApp(<PopupSambutan />, "/event");

    expect(await screen.findByRole("dialog", { name: "Salam dari ketua" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Lanjutkan" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("link", { name: /Baca sambutan lengkap/ }));
    expect(location.path).toBe("/");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  const poster = (id: number, extra: Partial<Settings["popups"][number]> = {}) => ({
    id,
    title: `Poster ${id}`,
    imageUrl: `/storage/popups/${id}.jpg`,
    text: null,
    buttonLabel: null,
    buttonUrl: null,
    ...extra,
  });

  it("sambutan selalu pertama, lalu popup tambahan bisa digeser", async () => {
    mockApi({
      "/settings": { ...ketua({}), popups: [poster(1, { text: "Ayo ikut.", buttonLabel: "Daftar", buttonUrl: "/event" }), poster(2)] },
    });
    renderWithApp(<PopupSambutan />);

    expect(await screen.findByRole("dialog", { name: "Selamat datang di Cabang Uji" })).toBeInTheDocument();
    expect(screen.getByText("Halaman 1 dari 3")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Daftar" })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Popup berikutnya" }));
    expect(screen.getByRole("dialog", { name: "Poster 1" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Poster 1" })).toHaveAttribute("src", "/storage/popups/1.jpg");
    expect(screen.getByRole("link", { name: "Daftar" })).toHaveAttribute("href", "/event");

    fireEvent.keyDown(screen.getByRole("dialog"), { key: "ArrowRight" });
    expect(screen.getByRole("dialog", { name: "Poster 2" })).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "ArrowRight" });
    expect(screen.getByRole("dialog", { name: "Selamat datang di Cabang Uji" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Popup sebelumnya" }));
    expect(screen.getByRole("dialog", { name: "Poster 2" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Tutup" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("popup tambahan tetap muncul walau sambutan dimatikan", async () => {
    // jsdom tidak memuat gambar; tanpa tiruan ini popup menunggu gambar pertama selamanya.
    vi.stubGlobal(
      "Image",
      class {
        onload: (() => void) | null = null;
        onerror: (() => void) | null = null;
        set src(_: string) {
          queueMicrotask(() => this.onload?.());
        }
      },
    );
    mockApi({ "/settings": { ...ketua({ popupText: null }), popups: [poster(1, { title: null })] } });
    renderWithApp(<PopupSambutan />);

    expect(await screen.findByRole("dialog", { name: "Pengumuman" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Popup berikutnya" })).not.toBeInTheDocument();
    expect(screen.queryByText("dr. Ketua Uji")).not.toBeInTheDocument();
  });
});
