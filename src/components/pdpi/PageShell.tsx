import type { ReactNode } from "react";
import { Navbar } from "@/components/pdpi/Navbar";
import { Footer } from "@/components/pdpi/Footer";

type PageShellProps = {
  children: ReactNode;
};

export function PageShell({ children }: PageShellProps) {
  return (
    <div className="min-h-screen bg-ivory">
      <Navbar />
      <main className="pt-20 md:pt-24">{children}</main>
      <Footer />
    </div>
  );
}
