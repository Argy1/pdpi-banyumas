import type { ReactNode } from "react";

const tones = {
  putih: "",
  kabut: "bg-kabut",
  slamet: "di-gelap bg-slamet text-white",
  malam: "di-gelap bg-malam text-white",
};

type SectionShellProps = {
  children: ReactNode;
  tone?: keyof typeof tones;
  id?: string;
  className?: string;
};

/** Satu bidang selebar halaman. */
export function SectionShell({ children, tone = "putih", id, className = "" }: SectionShellProps) {
  return (
    <section id={id} className={`${tones[tone]} ${className}`}>
      <div className="wadah py-10 lg:py-16">{children}</div>
    </section>
  );
}
