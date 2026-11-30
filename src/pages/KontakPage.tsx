import { useMemo, useState } from "react";
import { CheckCircle2, Clock3, Mail, MapPin, MessageSquare, PhoneCall } from "lucide-react";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { FilterBar } from "@/components/pdpi/FilterBar";
import { EmptyState } from "@/components/pdpi/EmptyState";

const faqItems = [
  {
    q: "Bagaimana cara mendaftar keanggotaan PDPI Cabang Surakarta?",
    a: "Pendaftaran dilakukan melalui portal keanggotaan resmi dan diverifikasi oleh sekretariat.",
    tag: "keanggotaan",
  },
  {
    q: "Apakah tersedia informasi kerja sama kegiatan ilmiah?",
    a: "Tersedia. Kirimkan proposal awal melalui email agar tim dapat menyiapkan jadwal pembahasan.",
    tag: "kolaborasi",
  },
  {
    q: "Bagaimana mengakses dokumen resmi kepengurusan?",
    a: "Dokumen dapat diakses melalui halaman dokumen atau permintaan resmi ke sekretariat.",
    tag: "dokumen",
  },
];

export default function KontakPage() {
  const [step, setStep] = useState(1);
  const [topic, setTopic] = useState("keanggotaan");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [faqQuery, setFaqQuery] = useState("");

  const isStepOneValid = name.trim().length > 2 && /\S+@\S+\.\S+/.test(email);
  const isStepTwoValid = message.trim().length > 10;

  const filteredFaq = useMemo(
    () =>
      faqItems.filter(
        (item) =>
          item.q.toLowerCase().includes(faqQuery.toLowerCase()) ||
          item.a.toLowerCase().includes(faqQuery.toLowerCase()) ||
          item.tag.toLowerCase().includes(faqQuery.toLowerCase()),
      ),
    [faqQuery],
  );

  const submitForm = () => {
    if (!isStepOneValid || !isStepTwoValid) return;
    setSubmitted(true);
  };

  return (
    <PageShell>
      <PageHero
        config={{
          label: "Kontak",
          title: "Sekretariat PDPI Cabang Surakarta",
          description: "Terhubung langsung untuk layanan organisasi, kolaborasi, administrasi keanggotaan, dan komunikasi resmi.",
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Kontak" }],
          stats: [
            { label: "SLA Respons", value: 2, suffix: " hari" },
            { label: "Kanal Aktif", value: 4 },
            { label: "Permintaan/Bulan", value: 180, suffix: "+" },
            { label: "Tingkat Penyelesaian", value: 96, suffix: "%" },
          ],
          cta: { label: "Kirim Pesan", href: "#form-kontak" },
          secondaryCta: { label: "Lihat FAQ", href: "#faq" },
        }}
        tickerItems={["Email: pdpijatim@gmail.com", "Telepon: 085646750777", "Jam layanan: Senin-Jumat, 08.00-16.00 WIB"]}
      />

      <SectionShell tone="white">
        <div className="grid gap-5 lg:grid-cols-[5fr_7fr]">
          <div className="space-y-3">
            <div className="rounded-2xl border border-slate-200 bg-ivory p-4 shadow-soft">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-slate-dark">
                <Mail size={14} className="text-teal" />
                pdpijatim@gmail.com
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-ivory p-4 shadow-soft">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-slate-dark">
                <PhoneCall size={14} className="text-teal" />
                085646750777
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-ivory p-4 shadow-soft">
              <p className="inline-flex items-start gap-2 text-sm text-slate-dark">
                <MapPin size={14} className="mt-0.5 text-teal" />
                KSM Pulmonologi dan Kedokteran Respirasi - RSUD Dr. Moewardi lantai 2, Jl. Kol. Sutarto No. 132 Surakarta
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-ivory p-4 shadow-soft">
              <p className="inline-flex items-center gap-2 text-sm text-slate-dark">
                <Clock3 size={14} className="text-teal" />
                Senin - Jumat, 08.00 - 16.00 WIB
              </p>
            </div>
          </div>

          <div id="form-kontak" className="rounded-3xl border border-white/12 bg-dark-gradient p-6 shadow-card">
            {!submitted ? (
              <>
                <p className="section-label-light">
                  <span className="h-px w-5 bg-teal-bright" />
                  Form Cerdas Bertahap
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold text-white">Kirim pesan ke sekretariat</h2>

                <div className="mt-5 flex gap-2">
                  {[1, 2].map((number) => (
                    <button
                      key={number}
                      onClick={() => setStep(number)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                        step === number ? "bg-white text-navy" : "border border-white/25 bg-white/10 text-white"
                      }`}
                    >
                      Step {number}
                    </button>
                  ))}
                </div>

                {step === 1 ? (
                  <div className="mt-4 grid gap-3">
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="rounded-xl border border-white/16 bg-white/8 px-3 py-2 text-sm text-white focus:border-teal/45 focus:outline-none"
                    >
                      <option value="keanggotaan">Topik: Keanggotaan</option>
                      <option value="kolaborasi">Topik: Kolaborasi</option>
                      <option value="dokumen">Topik: Dokumen</option>
                      <option value="event">Topik: Event</option>
                    </select>
                    <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama lengkap" className="rounded-xl border border-white/16 bg-white/8 px-3 py-2 text-sm text-white placeholder:text-white/60" />
                    <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email aktif" className="rounded-xl border border-white/16 bg-white/8 px-3 py-2 text-sm text-white placeholder:text-white/60" />
                    <button
                      disabled={!isStepOneValid}
                      onClick={() => setStep(2)}
                      className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-navy disabled:opacity-50"
                    >
                      Lanjut Step 2
                    </button>
                  </div>
                ) : (
                  <div className="mt-4 grid gap-3">
                    <textarea
                      rows={6}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Jelaskan kebutuhan Anda secara singkat dan jelas..."
                      className="rounded-xl border border-white/16 bg-white/8 px-3 py-2 text-sm text-white placeholder:text-white/60"
                    />
                    <div className="flex gap-2">
                      <button onClick={() => setStep(1)} className="rounded-xl border border-white/25 px-4 py-2 text-sm font-semibold text-white">
                        Kembali
                      </button>
                      <button
                        disabled={!isStepTwoValid}
                        onClick={submitForm}
                        className="inline-flex items-center gap-1 rounded-xl bg-teal-gradient px-4 py-2 text-sm font-semibold text-navy disabled:opacity-50"
                      >
                        <MessageSquare size={14} />
                        Kirim Pesan
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="rounded-2xl border border-white/20 bg-white/10 p-5 text-center">
                <CheckCircle2 size={28} className="mx-auto text-teal-bright" />
                <p className="mt-2 font-display text-2xl font-bold text-white">Pesan berhasil dikirim</p>
                <p className="mt-1 text-sm text-white/72">Tim sekretariat akan menindaklanjuti sesuai SLA respons.</p>
                <button onClick={() => setSubmitted(false)} className="mt-4 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-navy">
                  Kirim Pesan Baru
                </button>
              </div>
            )}
          </div>
        </div>
      </SectionShell>

      <SectionShell tone="ivory">
        <div id="faq" className="space-y-4">
          <FilterBar query={faqQuery} onQueryChange={setFaqQuery} queryPlaceholder="Cari FAQ..." />
          {filteredFaq.length === 0 ? (
            <EmptyState title="FAQ tidak ditemukan" description="Coba gunakan kata kunci lain untuk mencari pertanyaan." />
          ) : (
            <div className="space-y-3">
              {filteredFaq.map((item) => (
                <article key={item.q} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                  <p className="font-semibold text-navy">{item.q}</p>
                  <p className="mt-1.5 text-sm text-slate-brand">{item.a}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </SectionShell>
    </PageShell>
  );
}
