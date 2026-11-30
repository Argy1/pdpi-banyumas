import { Navbar } from "@/components/pdpi/Navbar";
import { HeroSection } from "@/components/pdpi/HeroSection";
import { QuickAccessSection } from "@/components/pdpi/QuickAccessSection";
import { MenuFiturSection } from "@/components/pdpi/MenuFiturSection";
import { ChairmanSection } from "@/components/pdpi/ChairmanSection";
import { ManagementSection } from "@/components/pdpi/ManagementSection";
import { ProgramsSection } from "@/components/pdpi/ProgramsSection";
import { StatsSection } from "@/components/pdpi/StatsSection";
import { EventsSection } from "@/components/pdpi/EventsSection";
import { NewsSection } from "@/components/pdpi/NewsSection";
import { GallerySection } from "@/components/pdpi/GallerySection";
import { PartnersSection } from "@/components/pdpi/PartnersSection";
import { ContactSection } from "@/components/pdpi/ContactSection";
import { CtaSection } from "@/components/pdpi/CtaSection";
import { Footer } from "@/components/pdpi/Footer";
import { usePageMeta } from "@/hooks/use-page-meta";

const Index = () => {
  usePageMeta();

  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <QuickAccessSection />
      <MenuFiturSection />
      <ChairmanSection />
      <ManagementSection />
      <ProgramsSection />
      <StatsSection />
      <EventsSection />
      <NewsSection />
      <GallerySection />
      <PartnersSection />
      <CtaSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
