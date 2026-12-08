import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

/** Judul bagian beranda, dengan tautan ke halaman lengkapnya di ujung kanan. */
export function JudulBagian({ judul, ke, label }: { judul: string; ke?: string; label?: string }) {
  return (
    <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
      <h2 className="text-[2rem] lg:text-[2.6rem]">{judul}</h2>
      {ke && label ? (
        <Link to={ke} className="tautan shrink-0 pb-1">
          {label}
          <ArrowRight size={18} aria-hidden />
        </Link>
      ) : null}
    </div>
  );
}
