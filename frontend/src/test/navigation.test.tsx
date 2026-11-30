import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Link, MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ScrollManager } from "@/components/pdpi/ScrollManager";
import NotFound from "@/pages/NotFound";
import { mockApi, renderWithApp } from "./fake-api";

const scrollTo = vi.fn();
const scrollIntoView = vi.fn();

beforeEach(() => {
  window.scrollTo = scrollTo;
  Element.prototype.scrollIntoView = scrollIntoView;
});

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  vi.unstubAllGlobals();
});

function renderLinks() {
  render(
    <MemoryRouter>
      <ScrollManager />
      <Link to="/pengurus">pindah</Link>
      <Link to="/pengurus?q=a">saring</Link>
      <Link to="/kontak#faq">faq</Link>
      <div id="faq" />
    </MemoryRouter>,
  );
}

describe("ScrollManager", () => {
  it("kembali ke atas saat berpindah halaman", () => {
    renderLinks();

    fireEvent.click(screen.getByText("pindah"));

    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }));
  });

  it("tidak menggulir saat hanya parameter pencarian yang berubah", () => {
    renderLinks();
    fireEvent.click(screen.getByText("pindah"));
    scrollTo.mockClear();

    fireEvent.click(screen.getByText("saring"));

    expect(scrollTo).not.toHaveBeenCalled();
  });

  it("menggulir ke bagian yang disebut di alamat", async () => {
    renderLinks();

    fireEvent.click(screen.getByText("faq"));

    await waitFor(() => expect(scrollIntoView).toHaveBeenCalled());
  });
});

describe("halaman 404", () => {
  it("berbahasa Indonesia, berjudul, dan menawarkan kembali ke beranda", async () => {
    mockApi();
    renderWithApp(<NotFound />, "/tidak-ada");

    expect(screen.getByRole("heading", { name: "Halaman tidak ditemukan" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Kembali ke Beranda" })).toHaveAttribute("href", "/");
    await waitFor(() => expect(document.title).toBe("Halaman tidak ditemukan | Cabang Uji"));
  });
});
