import { ArrowRight, Download } from "lucide-react";
import { Link } from "react-router-dom";
import { useHome } from "@/hooks/use-api";
import type { DocumentItem } from "@/lib/api";
import { formatDate, formatFileSize } from "@/lib/format";

export function BarisDokumen({ dokumen }: { dokumen: DocumentItem }) {
  return (
    <li>
      <a href={dokumen.downloadUrl} className="group flex items-center gap-4 border-b-2 border-garis py-4">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-soga text-white">
          <Download size={20} aria-hidden />
        </span>
        <span className="min-w-0">
          <span className="block font-bold leading-snug group-hover:text-wedelan group-hover:underline">{dokumen.title}</span>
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
    <div className="wadah grid gap-10 py-8 xl:grid-cols-[1.2fr_0.8fr] xl:gap-14">
      {documents.length ? (
        <section id="dokumen">
          <h2 className="text-[2rem] lg:text-[2.5rem]">Dokumen terbaru</h2>
          <ul className="mt-3">
            {documents.map((dokumen) => (
              <BarisDokumen key={dokumen.id} dokumen={dokumen} />
            ))}
          </ul>
          <Link to="/dokumen" className="tautan mt-5 inline-block">
            Semua dokumen
          </Link>
        </section>
      ) : null}

      <aside className={`self-start rounded-3xl bg-kunyit p-7 ${documents.length ? "" : "xl:col-span-2"}`}>
        <h2 className="text-[1.9rem]">Perlu bantuan sekretariat?</h2>
        <p className="mt-3 max-w-[40ch]">Urusan keanggotaan, dokumen, kegiatan, dan kerja sama dikirim lewat satu formulir.</p>
        <Link to="/kontak" className="tombol tombol-wulung mt-5">
          Kirim pesan
          <ArrowRight size={18} aria-hidden />
        </Link>
      </aside>
    </div>
  );
}
