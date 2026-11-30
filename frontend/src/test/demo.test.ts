import { describe, expect, it } from "vitest";
import { demoRequest } from "@/demo/server";
import { bacaData } from "@/demo/store";
import type { DocumentList, EventList, HomeData, NewsDetail, NewsList, Settings } from "@/lib/api";

describe("versi demo", () => {
  it("menandai semua isi rekaan dengan kata Contoh", async () => {
    const home = await demoRequest<HomeData>("/home");
    const semua = [...home.events, ...home.news, ...home.documents, ...home.galleries];

    expect(semua.length).toBeGreaterThan(0);
    expect(semua.every((item) => item.title.startsWith("Contoh:"))).toBe(true);
  });

  it("memakai data bawaan tanpa nama orang bila tidak ada data asli", async () => {
    expect((await demoRequest<Settings>("/settings")).chairman.name).toBeNull();
    expect(bacaData("")).toEqual({});
    expect(() => bacaData("{")).toThrow("DEMO_DATA");
  });

  it("menyaring daftar seperti API", async () => {
    const acara = await demoRequest<EventList>("/events?format=online");
    const berita = await demoRequest<NewsList>("/news?category=ilmiah");
    const dokumen = await demoRequest<DocumentList>("/documents?q=panduan");

    expect(acara.data.map((item) => item.format)).toEqual(["online"]);
    expect(berita.meta.total).toBe(1);
    expect(dokumen.data).toHaveLength(1);
  });

  it("membuka rincian dan menolak alamat yang tidak ada", async () => {
    expect((await demoRequest<NewsDetail>("/news/contoh-rapat-kerja")).bodyHtml).toContain("contoh");
    await expect(demoRequest("/news/tidak-ada")).rejects.toMatchObject({ status: 404 });
    await expect(demoRequest("/lain")).rejects.toMatchObject({ status: 404 });
  });

  it("tidak mengirim pesan", async () => {
    await expect(demoRequest("/contact", { method: "POST" })).rejects.toMatchObject({ status: 422 });
  });
});
