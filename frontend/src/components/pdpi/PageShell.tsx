import type { ReactNode } from "react";
import { Navbar } from "@/components/pdpi/Navbar";
import { Footer } from "@/components/pdpi/Footer";
import { usePageMeta } from "@/hooks/use-page-meta";

type PageShellProps = {
  children: ReactNode;
  /** Judul tab tanpa nama cabang. */
  title?: string;
  description?: string;
};

export function PageShell({ children, title, description }: PageShellProps) {
  usePageMeta(title, description);

  return (
    <div className="min-h-screen">
      <Navbar />
      {/* Ruang kiri untuk kepala kain dan tumpal; ruang bawah untuk bilah menu ponsel. */}
      <div className="flex min-h-screen flex-col pb-[4.4rem] lg:pb-0 lg:pl-[calc(19rem+30px)]">
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </div>
  );
}
