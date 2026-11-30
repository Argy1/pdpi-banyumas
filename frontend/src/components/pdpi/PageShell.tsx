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
    <div className="min-h-screen bg-ivory">
      <Navbar />
      <main className="pt-20 md:pt-24">{children}</main>
      <Footer />
    </div>
  );
}
