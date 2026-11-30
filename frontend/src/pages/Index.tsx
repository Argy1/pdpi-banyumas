import { PageShell } from "@/components/pdpi/PageShell";
import { EventsSection } from "@/components/pdpi/EventsSection";
import { DocumentsSection } from "@/components/pdpi/DocumentsSection";
import { ManagementSection } from "@/components/pdpi/ManagementSection";
import { ChairmanSection } from "@/components/pdpi/ChairmanSection";
import { NewsSection } from "@/components/pdpi/NewsSection";
import { GallerySection } from "@/components/pdpi/GallerySection";
import { StatsSection } from "@/components/pdpi/StatsSection";
import { PartnersSection } from "@/components/pdpi/PartnersSection";

const Index = () => (
  <PageShell>
    <header className="wadah flex flex-wrap items-end justify-between gap-x-8 gap-y-3 pb-7 pt-6 lg:pt-12">
      <h1 className="max-w-[10em] text-[2.55rem] leading-[1.02] sm:text-6xl lg:text-[4.1rem]">Agenda dokter paru Banyumas</h1>
      <p className="max-w-[26ch] text-redup lg:pb-1.5">Kegiatan ilmiah dan organisasi cabang, beserta pendaftarannya.</p>
    </header>
    <EventsSection />
    <DocumentsSection />
    <ManagementSection />
    <ChairmanSection />
    <NewsSection />
    <GallerySection />
    <StatsSection />
    <PartnersSection />
  </PageShell>
);

export default Index;
