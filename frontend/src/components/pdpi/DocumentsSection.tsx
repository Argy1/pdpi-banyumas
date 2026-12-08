import { ArrowRight, Download } from "lucide-react";
import { Link } from "react-router-dom";
import { JudulBagian } from "@/components/pdpi/JudulBagian";
import { useHome } from "@/hooks/use-api";
import type { DocumentItem } from "@/lib/api";
import { formatDate, formatFileSize } from "@/lib/format";

export function BarisDokumen({ dokumen }: { dokumen: DocumentItem }) {
  return (
    <li>
      <a href={dokumen.downloadUrl} className="group flex items-center gap-4 border-b border-garis py-5">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-kabut text-slamet">
          <Download size={20} aria-hidden />
        </span>
        <span className="min-w-0">
          <span className="block font-bold leading-snug group-hover:text-senja-tua group-hover:underline">{dokumen.title}</span>
          <span className="mt-0.5 block text-sm text-redup">
            {[dokumen.categoryLabel, dokumen.fileType?.toUpperCase(), formatFileSize(dokumen.fileSize), formatDate(dokumen.date)]
              .filter(Boolean)
              .join(" · ")}
          </span>
        </span>
      </a>
    </li>
  );
}

/** Dokumen terbaru berdampingan dengan jalan cepat ke sekretariat. */
export function DocumentsSection() {
  const documents = useHome().data?.documents ?? [];

  return (
    <div className="wadah grid gap-10 py-14 lg:grid-cols-[1.5fr_1fr] lg:gap-14 lg:py-20">
      {documents.length ? (
        <section id="dokumen">
          <JudulBagian judul="Dokumen terbaru" ke="/dokumen" label="Semua dokumen" />
          <ul className="mt-5">
            {documents.map((dokumen) => (
              <BarisDokumen key={dokumen.id} dokumen={dokumen} />
            ))}
          </ul>
        </section>
      ) : null}

      <aside className={`self-start rounded-3xl bg-kabut p-7 sm:p-9 ${documents.length ? "" : "lg:col-span-2"}`}>
        <h2 className="text-2xl">Perlu bantuan sekretariat?</h2>
        <p className="mt-3 max-w-[44ch] text-redup">Urusan keanggotaan, dokumen, kegiatan, dan kerja sama dikirim lewat satu formulir.</p>
        <Link to="/kontak" className="tombol tombol-malam mt-6">
          Kirim pesan
          <ArrowRight size={18} aria-hidden />
        </Link>
      </aside>
    </div>
  );
}
