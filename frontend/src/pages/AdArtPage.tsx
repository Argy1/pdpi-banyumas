import { CheckCircle, Download, FileText, ScrollText } from "lucide-react";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { RevealOnScroll } from "@/components/pdpi/RevealOnScroll";
import { QueryView } from "@/components/pdpi/DataState";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { useDocuments, useSiteName } from "@/hooks/use-api";
import { formatFileSize } from "@/lib/format";

const adArtData = [
  {
    title: "Anggaran Dasar",
    desc: "Dokumen dasar yang mengatur pembentukan, tujuan, dan struktur organisasi PDPI",
    items: [
      "Nama, Waktu dan Kedudukan",
      "Asas, Sifat dan Tujuan",
      "Keanggotaan",
      "Struktur Organisasi",
      "Musyawarah dan Rapat",
      "Keuangan dan Kekayaan",
      "Perubahan AD dan Pembubaran",
    ],
  },
  {
    title: "Anggaran Rumah Tangga",
    desc: "Ketentuan pelaksanaan yang mengatur operasional dan tata kerja organisasi",
    items: [
      "Hak dan Kewajiban Anggota",
      "Tata Cara Pemilihan Pengurus",
      "Tugas dan Wewenang Pengurus",
      "Cabang dan Wilayah",
      "Komisi dan Kelompok Kerja",
      "Sanksi dan Penyelesaian Sengketa",
      "Ketentuan Peralihan",
    ],
  },
];

const highlights = [
  "Ditetapkan dalam Musyawarah Nasional",
  "Menjadi landasan hukum seluruh kegiatan",
  "Berlaku untuk seluruh anggota dan cabang",
  "Dapat diubah melalui mekanisme MUNAS",
];

/** Dokumen Tata Kelola yang judulnya menyebut AD, ART, atau Anggaran. */
const AD_ART_TITLE = /\bad\b|\bart\b|anggaran (dasar|rumah)/i;

export default function AdArtPage() {
  const name = useSiteName();
  const query = useDocuments({ category: "tata-kelola" });
  const files = (query.data?.data ?? []).filter((doc) => AD_ART_TITLE.test(doc.title));

  return (
    <PageShell title="AD/ART" description="Anggaran Dasar dan Anggaran Rumah Tangga organisasi.">
      <PageHero
        config={{
          label: "Anggaran Dasar / Anggaran Rumah Tangga",
          title: "AD/ART PDPI",
          description: `Anggaran Dasar dan Anggaran Rumah Tangga sebagai landasan hukum organisasi profesi dokter paru di Indonesia, termasuk ${name}.`,
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Organisasi" }, { label: "AD/ART" }],
          cta: { label: "Berkas AD/ART", href: "#berkas-ad-art" },
        }}
      />

      <SectionShell tone="white">
        <RevealOnScroll className="mx-auto max-w-4xl text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal/12 text-teal">
            <ScrollText size={28} aria-hidden />
          </div>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-brand sm:text-base">
            AD/ART PDPI merupakan pedoman dasar yang mengatur seluruh aspek organisasi, mulai dari tujuan pendirian, struktur kepengurusan, hingga tata cara pengambilan keputusan.
          </p>

          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-2">
            {highlights.map((h) => (
              <div key={h} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-ivory px-4 py-3 text-left text-sm">
                <CheckCircle size={16} className="flex-shrink-0 text-gold" aria-hidden />
                <span className="text-slate-brand">{h}</span>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </SectionShell>

      <SectionShell tone="ivory">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          {adArtData.map((section, i) => (
            <RevealOnScroll key={section.title} delayMs={i * 120}>
              <div className="h-full rounded-3xl border border-slate-200 bg-white p-7 shadow-soft transition-all hover:-translate-y-1 hover:border-teal/35 hover:shadow-card">
                <div className="mb-5 flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gold/16 text-gold">
                    <FileText size={26} aria-hidden />
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-bold text-navy">{section.title}</h2>
                    <p className="text-xs text-slate-brand">{section.desc}</p>
                  </div>
                </div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-brand">Pokok bahasan</p>
                <ul className="space-y-2.5">
                  {section.items.map((item, idx) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-slate-dark">
                      <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-teal/12 text-xs font-semibold text-teal">
                        {idx + 1}
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </SectionShell>

      <SectionShell tone="dark">
        <div id="berkas-ad-art" className="scroll-mt-28 text-center">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Dokumen Lengkap</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-white/72 sm:text-base">Berkas AD/ART PDPI untuk referensi lengkap.</p>
          <div className="mt-8">
            <QueryView query={query}>
              {() =>
                files.length ? (
                  <div className="flex flex-wrap justify-center gap-3">
                    {files.map((doc) => (
                      <SmartLink
                        key={doc.id}
                        href={doc.downloadUrl}
                        className="inline-flex items-center gap-2 rounded-2xl bg-gold-gradient px-7 py-3.5 text-sm font-bold text-white shadow-gold transition-opacity hover:opacity-90"
                      >
                        <Download size={18} aria-hidden />
                        Unduh {doc.title}
                        {doc.fileSize ? ` (${formatFileSize(doc.fileSize)})` : ""}
                      </SmartLink>
                    ))}
                  </div>
                ) : (
                  <p className="mx-auto max-w-xl rounded-2xl border border-white/16 bg-white/8 px-5 py-4 text-sm text-white/82">
                    Berkas AD/ART belum diunggah. Silakan hubungi sekretariat untuk memintanya.
                  </p>
                )
              }
            </QueryView>
          </div>
        </div>
      </SectionShell>
    </PageShell>
  );
}
