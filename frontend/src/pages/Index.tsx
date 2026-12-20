import { PageShell } from "@/components/pdpi/PageShell";
import { SliderBeranda } from "@/components/pdpi/SliderBeranda";
import { EventsSection } from "@/components/pdpi/EventsSection";
import { DirektoriSection } from "@/components/pdpi/DirektoriSection";
import { DocumentsSection } from "@/components/pdpi/DocumentsSection";
import { ManagementSection } from "@/components/pdpi/ManagementSection";
import { ChairmanSection } from "@/components/pdpi/ChairmanSection";
import { NewsSection } from "@/components/pdpi/NewsSection";
import { GallerySection } from "@/components/pdpi/GallerySection";
import { StatsSection } from "@/components/pdpi/StatsSection";
import { PartnersSection } from "@/components/pdpi/PartnersSection";

const Index = () => (
  <PageShell>
    <SliderBeranda />
    <EventsSection />
    <DirektoriSection />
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
