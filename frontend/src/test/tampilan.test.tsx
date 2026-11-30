import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AnimatedMetric } from "@/components/pdpi/AnimatedMetric";
import { HeroSection } from "@/components/pdpi/HeroSection";
import { mockApi, renderWithApp } from "./fake-api";

beforeEach(() => {
  vi.useFakeTimers();
  mockApi();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("AnimatedMetric", () => {
  it("menampilkan tahun tanpa pemisah ribuan", () => {
    render(<AnimatedMetric value={2025} suffix="-2028" label="Masa Bakti" isYear />);

    expect(screen.getByText("Masa Bakti").previousElementSibling).toHaveTextContent("2025-2028");
  });
});

function renderCarousel() {
  const { container } = renderWithApp(<HeroSection />);
  const cards = () => [...container.querySelectorAll<HTMLAnchorElement>("a[style]")];
  const center = () => cards().find((card) => card.style.left === "50%")!;
  return { cards, center, track: () => cards()[0].parentElement! };
}

describe("carousel hero", () => {
  it("menggeser kartu yang sama, bukan membuat ulang, agar animasinya berjalan", () => {
    const carousel = renderCarousel();
    const before = carousel.center();

    fireEvent.click(screen.getByRole("button", { name: "Berikutnya" }));

    expect(before.isConnected).toBe(true);
    expect(before.style.left).not.toBe("50%");
    expect(carousel.center()).not.toBe(before);
  });

  it("tetap menampilkan kartu setelah mundur melewati kartu pertama", () => {
    const carousel = renderCarousel();
    const total = carousel.cards().length;

    fireEvent.click(screen.getByRole("button", { name: "Sebelumnya" }));
    fireEvent.click(screen.getByRole("button", { name: "Sebelumnya" }));

    expect(carousel.cards()).toHaveLength(total);
    expect(carousel.center()).toHaveAttribute("href", "/berita");
  });

  it("berputar sendiri", () => {
    const carousel = renderCarousel();
    const before = carousel.center();

    act(() => vi.advanceTimersByTime(3600));

    expect(carousel.center()).not.toBe(before);
  });

  it("berhenti berputar saat disorot atau difokus", () => {
    const carousel = renderCarousel();
    const before = carousel.center();

    fireEvent.mouseEnter(carousel.track());
    act(() => vi.advanceTimersByTime(8000));
    expect(carousel.center()).toBe(before);

    fireEvent.mouseLeave(carousel.track());
    fireEvent.focusIn(before);
    act(() => vi.advanceTimersByTime(8000));
    expect(carousel.center()).toBe(before);

    fireEvent.focusOut(before);
    act(() => vi.advanceTimersByTime(3600));
    expect(carousel.center()).not.toBe(before);
  });
});
