import { Download } from "lucide-react";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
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
          title: "AD/ART PDPI",
          description: `Anggaran Dasar dan Anggaran Rumah Tangga sebagai landasan hukum organisasi profesi dokter paru di Indonesia, termasuk ${name}.`,
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Profil", href: "/tentang" }, { label: "AD/ART" }],
          cta: { label: "Berkas AD/ART", href: "#berkas-ad-art" },
        }}
      />

      <SectionShell className="[&>div]:!pt-0">
        <p className="max-w-[68ch]">
          AD/ART PDPI merupakan pedoman dasar yang mengatur seluruh aspek organisasi, mulai dari tujuan pendirian, struktur kepengurusan, hingga tata cara pengambilan keputusan.
        </p>
        <ul className="mt-5 max-w-[68ch] list-disc space-y-1 pl-6">
          {highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>

        <div className="mt-9 grid gap-9 md:grid-cols-2">
          {adArtData.map((section) => (
            <section key={section.title}>
              <h2 className="text-2xl">{section.title}</h2>
              <p className="mt-1.5 text-redup">{section.desc}</p>
              <ol aria-label={`Pokok bahasan ${section.title}`} className="mt-3 border-t-2 border-garis">
                {section.items.map((item, idx) => (
                  <li key={item} className="flex gap-4 border-b-2 border-garis py-2.5">
                    <span className="w-6 font-judul font-extrabold tabular-nums text-soga">{idx + 1}</span>
                    {item}
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </SectionShell>

      <SectionShell tone="wedelan" id="berkas-ad-art">
        <h2 className="text-[2rem]">Dokumen lengkap</h2>
        <p className="mt-2 text-white/82">Berkas AD/ART PDPI untuk referensi lengkap.</p>
        <div className="mt-6">
          <QueryView query={query}>
            {() =>
              files.length ? (
                <div className="flex flex-wrap gap-3">
                  {files.map((doc) => (
                    <SmartLink key={doc.id} href={doc.downloadUrl} className="tombol tombol-kunyit">
                      <Download size={18} aria-hidden />
                      Unduh {doc.title}
                      {doc.fileSize ? ` (${formatFileSize(doc.fileSize)})` : ""}
                    </SmartLink>
                  ))}
                </div>
              ) : (
                <p className="max-w-xl rounded-2xl border-2 border-white/38 px-5 py-4">
                  Berkas AD/ART belum diunggah. Silakan hubungi sekretariat untuk memintanya.
                </p>
              )
            }
          </QueryView>
        </div>
      </SectionShell>
    </PageShell>
  );
}
