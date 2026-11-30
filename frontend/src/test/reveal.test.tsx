import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { RevealOnScroll } from "@/components/pdpi/RevealOnScroll";

let notify: IntersectionObserverCallback;
let options: IntersectionObserverInit | undefined;

class ObserverSpy {
  constructor(callback: IntersectionObserverCallback, init?: IntersectionObserverInit) {
    notify = callback;
    options = init;
  }
  observe() {}
  unobserve() {}
  disconnect() {}
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("RevealOnScroll", () => {
  it("muncul begitu sebagian kecil terlihat, setinggi apa pun isinya", () => {
    vi.stubGlobal("IntersectionObserver", ObserverSpy);
    render(<RevealOnScroll>daftar panjang</RevealOnScroll>);

    // Syarat berupa persentase tidak pernah terpenuhi bila isi jauh lebih tinggi dari layar.
    expect(options?.threshold).toBe(0);
    expect(screen.getByText("daftar panjang")).toHaveClass("reveal-hidden");

    act(() => notify([{ isIntersecting: true, target: document.body } as unknown as IntersectionObserverEntry], {} as IntersectionObserver));

    expect(screen.getByText("daftar panjang")).toHaveClass("reveal-visible");
  });
});
