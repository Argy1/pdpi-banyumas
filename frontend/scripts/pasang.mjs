// Menyalin hasil build web publik ke dalam backend Laravel, supaya satu domain menyajikan semuanya.
import { copyFileSync, cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const frontend = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(frontend, "dist");
const backend = resolve(frontend, "..", "backend");

if (!existsSync(join(dist, "index.html"))) {
  throw new Error('Hasil build belum ada. Jalankan "npm run pasang", bukan skrip ini langsung.');
}

// Kedua folder ini seluruhnya hasil salinan. Dikosongkan dulu supaya file yang sudah
// dibuang dari web (build lama, gambar lama) tidak tertinggal di server.
for (const folder of ["web", "assets"]) {
  rmSync(join(backend, "public", folder), { recursive: true, force: true });
}

for (const name of readdirSync(dist)) {
  // robots.txt milik Laravel dipertahankan; index.html disajikan lewat Laravel.
  if (name === "index.html" || name === "robots.txt") continue;
  cpSync(join(dist, name), join(backend, "public", name), { recursive: true });
}

mkdirSync(join(backend, "resources", "web"), { recursive: true });
copyFileSync(join(dist, "index.html"), join(backend, "resources", "web", "index.html"));

console.log("Web publik sudah dipasang ke folder backend.");
