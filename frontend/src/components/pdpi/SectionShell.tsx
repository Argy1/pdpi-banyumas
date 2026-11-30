import type { ReactNode } from "react";

const tones = {
  mori: "",
  abu: "bg-abu",
  wedelan: "di-gelap bg-wedelan text-white",
  soga: "di-gelap bg-soga text-white",
};

type SectionShellProps = {
  children: ReactNode;
  tone?: keyof typeof tones;
  id?: string;
  className?: string;
};

/** Satu bidang kain selebar badan halaman. */
export function SectionShell({ children, tone = "mori", id, className = "" }: SectionShellProps) {
  return (
    <section id={id} className={`${tones[tone]} ${className}`}>
      <div className="wadah py-9 lg:py-14">{children}</div>
    </section>
  );
}
