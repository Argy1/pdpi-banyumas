/// <reference types="node" />
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import resolveConfig from "tailwindcss/resolveConfig";
import { describe, expect, it } from "vitest";
import config from "../../tailwind.config";

// Tailwind diam-diam tidak membuat CSS untuk opasitas di luar skala, misalnya text-white/72.
const scale = Object.keys(resolveConfig(config).theme.opacity);
const pattern = /(?<=[\s"`'])(?:[a-z0-9-]+:)*(?:(?:text|bg|border|from|via|to|ring|fill|stroke)-[a-z-]+\/|opacity-)(\d+)(?=[\s"`'])/g;

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === "test" ? [] : sourceFiles(full);
    return /\.tsx?$/.test(entry.name) ? [full] : [];
  });
}

describe("kelas opasitas Tailwind", () => {
  it("semua nilai yang dipakai terdaftar di skala", () => {
    const unknown = sourceFiles(path.resolve(__dirname, "..")).flatMap((file) =>
      [...readFileSync(file, "utf8").matchAll(pattern)]
        .filter((match) => !scale.includes(match[1]))
        .map((match) => `${path.basename(file)}: ${match[0]}`),
    );

    expect(unknown).toEqual([]);
  });
});
