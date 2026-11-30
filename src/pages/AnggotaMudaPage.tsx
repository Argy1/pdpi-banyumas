import { GraduationCap, UserCircle2 } from "lucide-react";
import { PageHero } from "@/components/pdpi/PageHero";
import { PageShell } from "@/components/pdpi/PageShell";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { anggotaMudaItems } from "@/data/anggotaMudaData";

const IMAGE_FALLBACK = "/assets/keraton-solo.jpg";

export default function AnggotaMudaPage() {
  return (
    <PageShell>
      <PageHero
        config={{
          label: "Anggota Muda",
          title: "Profil Anggota Muda PDPI Surakarta",
          description:
            "Ruang apresiasi untuk dokter muda yang sedang menempuh pendidikan pulmonologi dan kedokteran respirasi.",
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Anggota Muda" }],
          stats: [
            { label: "Profil Ditampilkan", value: anggotaMudaItems.length },
            { label: "Alumni S1 Terdata", value: 6 },
            { label: "Masuk PPDS Terbaru", value: 2027 },
            { label: "Kota Penempatan", value: 1, suffix: " Surakarta" },
          ],
          cta: { label: "Lihat Daftar", href: "#daftar-anggota-muda" },
          secondaryCta: { label: "Hubungi Sekretariat", href: "/kontak" },
        }}
        tickerItems={[
          "Data awal bersifat seed dan siap diperbarui",
          "Fokus pada regenerasi pulmonologi cabang",
          "Tema visual selaras dengan portal PDPI Surakarta",
        ]}
      />

      <SectionShell tone="ivory">
        <div id="daftar-anggota-muda" className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {anggotaMudaItems.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft transition-all hover:-translate-y-1 hover:shadow-card"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.foto}
                  alt={item.nama}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(event) => {
                    event.currentTarget.src = IMAGE_FALLBACK;
                  }}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,hsl(217_58%_10%_/_0.58))]" />
                <p className="absolute left-4 top-4 rounded-full border border-white/30 bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white">
                  Anggota Muda
                </p>
              </div>

              <div className="space-y-3 p-5">
                <h3 className="font-display text-2xl font-bold text-navy">{item.nama}</h3>
                <p className="inline-flex items-center gap-2 text-sm text-slate-brand">
                  <GraduationCap size={15} className="text-teal" />
                  {item.alumniS1}
                </p>
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                  <p className="inline-flex items-center gap-2 text-sm font-semibold text-slate-dark">
                    <UserCircle2 size={15} className="text-gold" />
                    Masuk PPDS: {item.masukPPDS}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </SectionShell>
    </PageShell>
  );
}
