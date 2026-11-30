import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// Alamat Laravel saat pengembangan ("php artisan serve").
const backend = process.env.BACKEND_URL ?? "http://127.0.0.1:8000";

/** File unduhan pengganti untuk dokumen contoh di versi demo. */
const demoFiles: Plugin = {
  name: "demo-files",
  generateBundle() {
    this.emitFile({
      type: "asset",
      fileName: "storage/contoh-dokumen.txt",
      source: "Dokumen contoh untuk versi demo web PDPI Cabang Banyumas.\nBukan dokumen resmi.\n",
    });
  },
};

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const demo = mode === "demo";

  return {
    server: {
      host: "::",
      port: 8080,
      hmr: {
        overlay: false,
      },
      proxy: { "/api": backend, "/storage": backend },
    },
    // Data demo hanya disisipkan ke build demo, tidak pernah ke build biasa.
    define: { __DEMO_DATA__: JSON.stringify(demo ? (process.env.DEMO_DATA ?? "") : "") },
    // Folder khusus supaya hasil build tidak bercampur dengan file di "public".
    build: {
      assetsDir: "web",
      // Pustaka yang jarang berubah dipisah supaya tetap tersimpan di browser setelah web diperbarui.
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [{ name: "vendor", test: /node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom|@tanstack)[\\/]/ }],
          },
        },
      },
    },
    plugins: [react(), demo && demoFiles],
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "./src"),
      },
      dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime"],
    },
  };
});
