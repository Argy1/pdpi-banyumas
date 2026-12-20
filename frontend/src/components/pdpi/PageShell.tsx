import type { ReactNode } from "react";
import { Navbar } from "@/components/pdpi/Navbar";
import { Footer } from "@/components/pdpi/Footer";
import { LanjutBaca } from "@/components/pdpi/LanjutBaca";
import { usePageMeta } from "@/hooks/use-page-meta";

type PageShellProps = {
  children: ReactNode;
  /** Judul tab tanpa nama cabang. */
  title?: string;
  description?: string;
};

/** Menu menumpang di atas isi, jadi tiap halaman harus dibuka dengan bidang gelap atau foto. */
export function PageShell({ children, title, description }: PageShellProps) {
  usePageMeta(title, description);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <LanjutBaca />
      <Footer />
    </div>
  );
}

/** Pengganti kepala halaman selama isi belum ada: ruang gelap setinggi menu. */
export function RuangMenu() {
  return <div className="h-[5.25rem] bg-malam lg:h-[6.25rem]" />;
}
