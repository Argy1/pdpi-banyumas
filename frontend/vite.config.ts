import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// Alamat Laravel saat pengembangan ("php artisan serve").
const backend = process.env.BACKEND_URL ?? "http://127.0.0.1:8000";

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
    // "/login" dan "/admin" milik panel admin; di hosting keduanya dilayani Laravel di domain yang sama.
    proxy: { "/api": backend, "/storage": backend, "/login": backend, "/admin": backend },
  },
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
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime"],
  },
});
