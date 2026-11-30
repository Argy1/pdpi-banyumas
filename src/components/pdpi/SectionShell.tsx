import type { ReactNode } from "react";
import { RevealOnScroll } from "@/components/pdpi/RevealOnScroll";

type SectionShellProps = {
  children: ReactNode;
  tone?: "white" | "ivory" | "dark";
  className?: string;
};

export function SectionShell({ children, tone = "white", className = "" }: SectionShellProps) {
  const toneClass =
    tone === "dark" ? "bg-dark-gradient" : tone === "ivory" ? "bg-ivory-gradient" : "bg-white";

  return (
    <section className={`${toneClass} px-5 py-16 sm:px-8 ${className}`}>
      <RevealOnScroll className="mx-auto max-w-7xl">{children}</RevealOnScroll>
    </section>
  );
}
