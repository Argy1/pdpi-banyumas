import { cleanup, fireEvent, screen, within } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import AdminDemo from "@/demo/admin/AdminDemo";
import { formValues, keHtml, resources, toRow } from "@/demo/admin/resources";
import { terapkan } from "@/demo/admin/settings-form";
import { demoRequest } from "@/demo/server";
import { getState, resetState, saveRow } from "@/demo/store";
import type { NewsList } from "@/lib/api";
import { renderWithApp } from "@/test/fake-api";

const buka = (url = "/admin") =>
  renderWithApp(
    <Routes>
      <Route path="/admin/*" element={<AdminDemo />} />
    </Routes>,
    url,
  );

const cari = (slug: string) => resources.find((item) => item.slug === slug)!;

afterEach(() => {
  cleanup();
  sessionStorage.clear();
  resetState();
});

describe("panel admin demo", () => {
  it("masuk dengan isian apa pun, lalu bisa keluar", async () => {
    buka();
    fireEvent.change(screen.getByLabelText("Kata sandi"), { target: { value: "apa saja" } });
    fireEvent.click(screen.getByRole("button", { name: "Masuk" }));

    expect(await screen.findByRole("heading", { name: /Selamat .*, Admin/ })).toBeInTheDocument();
    expect(JSON.stringify({ ...sessionStorage })).not.toContain("apa saja");

    fireEvent.click(screen.getByRole("button", { name: "Keluar" }));
    expect(screen.getByRole("button", { name: "Masuk" })).toBeInTheDocument();
  });

  it("meminta masuk dulu pada alamat menu mana pun", () => {
    buka("/admin/berita");

    expect(screen.getByRole("button", { name: "Masuk" })).toBeInTheDocument();
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
  });

  it("menambah berita yang langsung tampil di web", async () => {
    sessionStorage.setItem("pdpi-demo-masuk", "1");
    buka("/admin/berita?tambah");

    const form = within(screen.getByRole("dialog"));
    fireEvent.change(form.getByLabelText(/Judul/), { target: { value: "Kabar Baru" } });
    fireEvent.change(form.getByLabelText(/Ringkasan/), { target: { value: "Ringkas" } });
    fireEvent.change(form.getByLabelText(/^Isi/), { target: { value: "Paragraf pertama" } });
    fireEvent.change(form.getByLabelText(/Kategori/), { target: { value: "ilmiah" } });
    fireEvent.click(form.getByRole("button", { name: "Simpan" }));

    expect(await screen.findByRole("cell", { name: "Kabar Baru" })).toBeInTheDocument();
    const publik = await demoRequest<NewsList>("/news");
    expect(publik.data[0]).toMatchObject({ title: "Kabar Baru", categoryLabel: "Ilmiah" });
  });

  it("menyembunyikan isi yang saklar tampilnya dimatikan", async () => {
    const berita = cari("berita");
    for (const row of getState().news) saveRow("news", toRow(berita, { ...formValues(berita, row as never), shown: false }, row as never) as never);

    expect((await demoRequest<NewsList>("/news")).meta.total).toBe(0);
  });

  it("tidak menjalankan tag atau tautan skrip dari isian", () => {
    expect(keHtml('<img src=x onerror="a()">')).toBe('<p>&lt;img src=x onerror="a()"&gt;</p>');

    const mitra = toRow(cari("mitra"), { name: "X", abbreviation: "", url: "javascript:a()" }, undefined);
    expect(mitra.url).toBeNull();

    const settings = terapkan(getState().settings, { mapsUrl: "javascript:a()", mission: "satu\n\ndua" });
    expect(settings.mapsUrl).toBeNull();
    expect(settings.mission).toEqual(["satu", "dua"]);
  });

  it("mempertahankan isi baris yang disimpan tanpa diubah", () => {
    for (const resource of resources) {
      for (const row of getState()[resource.collection]) {
        const hasil = toRow(resource, formValues(resource, row as never), row as never);
        expect(hasil).toMatchObject({ ...row });
      }
    }
  });
});
