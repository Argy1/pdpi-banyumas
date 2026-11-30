import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import TentangPage from "./pages/TentangPage.tsx";
import SejarahPage from "./pages/SejarahPage.tsx";
import VisiMisiPage from "./pages/VisiMisiPage.tsx";
import AdArtPage from "./pages/AdArtPage.tsx";
import PengurusPage from "./pages/PengurusPage.tsx";
import ProgramPage from "./pages/ProgramPage.tsx";
import EventPage from "./pages/EventPage.tsx";
import BeritaPage from "./pages/BeritaPage.tsx";
import DokumenPage from "./pages/DokumenPage.tsx";
import KontakPage from "./pages/KontakPage.tsx";
import MarsPage from "./pages/MarsPage.tsx";
import LoginPage from "./pages/LoginPage.tsx";
import AnggotaMudaPage from "./pages/AnggotaMudaPage.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/beranda" element={<Index />} />
          <Route path="/tentang" element={<TentangPage />} />
          <Route path="/tentang/sejarah" element={<SejarahPage />} />
          <Route path="/tentang/visi-misi" element={<VisiMisiPage />} />
          <Route path="/tentang/ad-art" element={<AdArtPage />} />
          <Route path="/tentang/mars" element={<MarsPage />} />
          <Route path="/pengurus" element={<PengurusPage />} />
          <Route path="/program" element={<ProgramPage />} />
          <Route path="/event" element={<EventPage />} />
          <Route path="/berita" element={<BeritaPage />} />
          <Route path="/dokumen" element={<DokumenPage />} />
          <Route path="/kontak" element={<KontakPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/anggota-muda" element={<AnggotaMudaPage />} />
          <Route path="/mars-pdpi" element={<MarsPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
