import { fireEvent, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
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
});
