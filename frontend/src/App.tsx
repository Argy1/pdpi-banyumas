import { lazy, Suspense } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ScrollManager } from "@/components/pdpi/ScrollManager";
import { DemoBanner } from "@/demo/DemoBanner";
import { createQueryClient } from "@/lib/query-client";
import Index from "./pages/Index.tsx";
import TentangPage from "./pages/TentangPage.tsx";
import SejarahPage from "./pages/SejarahPage.tsx";
import VisiMisiPage from "./pages/VisiMisiPage.tsx";
import AdArtPage from "./pages/AdArtPage.tsx";
import PengurusPage from "./pages/PengurusPage.tsx";
import ProgramPage from "./pages/ProgramPage.tsx";
import EventPage from "./pages/EventPage.tsx";
import EventDetailPage from "./pages/EventDetailPage.tsx";
import BeritaPage from "./pages/BeritaPage.tsx";
import BeritaDetailPage from "./pages/BeritaDetailPage.tsx";
import GaleriPage from "./pages/GaleriPage.tsx";
import DokumenPage from "./pages/DokumenPage.tsx";
import KontakPage from "./pages/KontakPage.tsx";
import MarsPage from "./pages/MarsPage.tsx";
import AnggotaMudaPage from "./pages/AnggotaMudaPage.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = createQueryClient();

// Panel admin tiruan hanya ada di versi demo; di server asli /admin dilayani Laravel.
const AdminDemo = import.meta.env.VITE_DEMO === "1" ? lazy(() => import("@/demo/admin/AdminDemo")) : null;

// Daftar alamat ini harus sejalan dengan PageMeta::PAGES di backend (judul halaman dan sitemap).
const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <ScrollManager />
      {import.meta.env.VITE_DEMO === "1" && <DemoBanner />}
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/beranda" element={<Index />} />
        <Route path="/tentang" element={<TentangPage />} />
        <Route path="/tentang/sejarah" element={<SejarahPage />} />
        <Route path="/tentang/visi-misi" element={<VisiMisiPage />} />
        <Route path="/tentang/ad-art" element={<AdArtPage />} />
        <Route path="/tentang/mars" element={<MarsPage />} />
        <Route path="/mars-pdpi" element={<MarsPage />} />
        <Route path="/pengurus" element={<PengurusPage />} />
        <Route path="/anggota-muda" element={<AnggotaMudaPage />} />
        <Route path="/program" element={<ProgramPage />} />
        <Route path="/event" element={<EventPage />} />
        <Route path="/event/:slug" element={<EventDetailPage />} />
        <Route path="/berita" element={<BeritaPage />} />
        <Route path="/berita/:slug" element={<BeritaDetailPage />} />
        <Route path="/galeri" element={<GaleriPage />} />
        <Route path="/dokumen" element={<DokumenPage />} />
        <Route path="/kontak" element={<KontakPage />} />
        {AdminDemo && (
          <Route
            path="/admin/*"
            element={
              <Suspense fallback={null}>
                <AdminDemo />
              </Suspense>
            }
          />
        )}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;
