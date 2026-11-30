import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, Loader2, MessageSquare } from "lucide-react";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { FilterBar } from "@/components/pdpi/FilterBar";
import { EmptyState } from "@/components/pdpi/EmptyState";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { useFaqs, useSettings, useSiteName, useStats } from "@/hooks/use-api";
import { ApiError, sendContact, type Faq } from "@/lib/api";
import { contactChannels } from "@/lib/contact";
import { contactTopics } from "@/lib/options";
import { matchesQuery } from "@/lib/pdpi-data-utils";

const inputClass =
  "w-full rounded-xl border border-white/16 bg-white/8 px-3 py-2 text-sm text-white placeholder:text-white/66 focus:border-teal-bright focus:outline-none";

const empty = { name: "", email: "", message: "", website: "" };

function errorMessages(error: unknown) {
  if (!(error instanceof ApiError)) return ["Pesan belum terkirim. Coba lagi beberapa saat."];
  if (error.status === 429) return ["Terlalu banyak pengiriman. Coba lagi dalam satu menit."];
  if (error.status === 422) return Object.values(error.errors).flat();
  return ["Pesan belum terkirim. Periksa sambungan internet Anda, lalu coba lagi."];
}

function ContactForm() {
  const [params] = useSearchParams();
  const requested = params.get("topic");
  const [step, setStep] = useState(1);
  const [topic, setTopic] = useState(contactTopics.some((item) => item.value === requested) ? requested! : "keanggotaan");
  const [fields, setFields] = useState(empty);
  const send = useMutation({ mutationFn: sendContact });

  const set = (key: keyof typeof empty) => (event: { target: { value: string } }) =>
    setFields((current) => ({ ...current, [key]: event.target.value }));

  const isStepOneValid = fields.name.trim().length >= 3 && /^\S+@\S+\.\S+$/.test(fields.email.trim());
  const isStepTwoValid = fields.message.trim().length >= 10;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (step === 1) {
      if (isStepOneValid) setStep(2);
      return;
    }
    if (!isStepOneValid || !isStepTwoValid || send.isPending) return;
    send.mutate({
      topic,
      name: fields.name.trim(),
      email: fields.email.trim(),
      message: fields.message.trim(),
      website: fields.website,
    });
  };

  // Pesan berhasil hanya ditampilkan setelah server menyatakan pesan tersimpan.
  if (send.isSuccess) {
    return (
      <div role="status" className="rounded-2xl border border-white/22 bg-white/12 p-5 text-center">
        <CheckCircle2 size={28} className="mx-auto text-teal-bright" aria-hidden />
        <p className="mt-2 font-display text-2xl font-bold text-white">Pesan berhasil dikirim</p>
        <p className="mt-1 text-sm text-white/72">Sekretariat akan menindaklanjuti melalui email yang Anda tulis.</p>
        <button
          type="button"
          onClick={() => {
            send.reset();
            setFields(empty);
            setStep(1);
          }}
          className="mt-4 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-navy"
        >
          Kirim Pesan Baru
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <p className="section-label-light">
        <span className="h-px w-5 bg-teal-bright" />
        Formulir Dua Langkah
      </p>
      <h2 className="mt-2 font-display text-3xl font-bold text-white">Kirim pesan ke sekretariat</h2>

      <div className="mt-5 flex gap-2">
        {[1, 2].map((number) => (
          <button
            key={number}
            type="button"
            aria-current={step === number ? "step" : undefined}
            disabled={number === 2 && !isStepOneValid}
            onClick={() => setStep(number)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold disabled:opacity-52 ${
              step === number ? "bg-white text-navy" : "border border-white/24 bg-white/12 text-white"
            }`}
          >
            Langkah {number}
          </button>
        ))}
      </div>

      {/* Kolom jebakan untuk robot: tidak terlihat dan dilewati tombol Tab. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Situs web
          <input type="text" name="website" tabIndex={-1} autoComplete="off" value={fields.website} onChange={set("website")} />
        </label>
      </div>

      {step === 1 ? (
        <div className="mt-4 grid gap-3">
          <select aria-label="Topik pesan" value={topic} onChange={(e) => setTopic(e.target.value)} className={`${inputClass} [&>option]:text-navy`}>
            {contactTopics.map((item) => (
              <option key={item.value} value={item.value}>
                Topik: {item.label}
              </option>
            ))}
          </select>
          <input value={fields.name} onChange={set("name")} name="name" autoComplete="name" maxLength={150} aria-label="Nama lengkap" placeholder="Nama lengkap" className={inputClass} />
          <input value={fields.email} onChange={set("email")} type="email" name="email" autoComplete="email" maxLength={255} aria-label="Email aktif" placeholder="Email aktif" className={inputClass} />
          <button type="submit" disabled={!isStepOneValid} className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-navy disabled:opacity-52">
            Lanjut ke Langkah 2
          </button>
        </div>
      ) : (
        <div className="mt-4 grid gap-3">
          <textarea
            aria-label="Isi pesan"
            rows={6}
            maxLength={3000}
            value={fields.message}
            onChange={set("message")}
            placeholder="Jelaskan kebutuhan Anda secara singkat dan jelas (minimal 10 karakter)..."
            className={inputClass}
          />
          <p className="text-xs text-white/66">Nama, email, dan pesan Anda hanya dipakai sekretariat untuk menindaklanjuti.</p>
          {send.isError ? (
            <ul role="alert" className="rounded-xl border border-terra-light/52 bg-terra/22 px-3 py-2 text-sm text-white">
              {errorMessages(send.error).map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          ) : null}
          <div className="flex gap-2">
            <button type="button" onClick={() => setStep(1)} className="rounded-xl border border-white/24 px-4 py-2 text-sm font-semibold text-white">
              Kembali
            </button>
            <button
              type="submit"
              disabled={!isStepTwoValid || send.isPending}
              className="inline-flex items-center gap-1 rounded-xl bg-teal-gradient px-4 py-2 text-sm font-semibold text-navy disabled:opacity-52"
            >
              {send.isPending ? <Loader2 size={14} className="animate-spin motion-reduce:animate-none" aria-hidden /> : <MessageSquare size={14} aria-hidden />}
              {send.isPending ? "Mengirim…" : "Kirim Pesan"}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}

function FaqList({ items }: { items: Faq[] }) {
  const [query, setQuery] = useState("");
  const filtered = items.filter((item) => matchesQuery(`${item.question} ${item.answer} ${item.tag ?? ""}`, query));

  return (
    <div id="faq" className="scroll-mt-28 space-y-4">
      <h2 className="font-display text-3xl font-bold text-navy">Pertanyaan yang Sering Diajukan</h2>
      <FilterBar query={query} onQueryChange={setQuery} queryPlaceholder="Cari pertanyaan..." />
      {filtered.length === 0 ? (
        <EmptyState title="Pertanyaan tidak ditemukan" description="Coba gunakan kata kunci lain." />
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => (
            <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h3 className="font-body font-semibold text-navy">{item.question}</h3>
              <p className="mt-1.5 whitespace-pre-line text-sm text-slate-brand">{item.answer}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default function KontakPage() {
  const name = useSiteName();
  const channels = contactChannels(useSettings().data);
  const stats = useStats("kontak").data;
  const faqs = useFaqs().data ?? [];

  return (
    <PageShell title="Kontak" description={`Alamat dan kontak sekretariat ${name}.`}>
      <PageHero
        config={{
          label: "Kontak",
          title: `Sekretariat ${name}`,
          description: "Terhubung langsung untuk layanan organisasi, kolaborasi, administrasi keanggotaan, dan komunikasi resmi.",
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Kontak" }],
          stats,
          cta: { label: "Kirim Pesan", href: "#form-kontak" },
          secondaryCta: faqs.length ? { label: "Lihat Tanya Jawab", href: "#faq" } : undefined,
        }}
      />

      <SectionShell tone="white">
        <div className={`grid gap-5 ${channels.length ? "lg:grid-cols-[5fr_7fr]" : ""}`}>
          {channels.length ? (
            <ul className="space-y-3">
              {channels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <li key={channel.key} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-ivory p-4 shadow-soft">
                    <Icon size={16} className="mt-0.5 shrink-0 text-teal" aria-hidden />
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-wider text-slate-brand">{channel.label}</p>
                      {channel.href ? (
                        <SmartLink href={channel.href} className="text-sm font-semibold text-slate-dark [overflow-wrap:anywhere] hover:text-teal">
                          {channel.value}
                        </SmartLink>
                      ) : (
                        <p className="text-sm font-semibold text-slate-dark">{channel.value}</p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : null}

          <div id="form-kontak" className="relative scroll-mt-28 overflow-hidden rounded-3xl border border-white/12 bg-dark-gradient p-6 shadow-card">
            <ContactForm />
          </div>
        </div>
      </SectionShell>

      {faqs.length ? (
        <SectionShell tone="ivory">
          <FaqList items={faqs} />
        </SectionShell>
      ) : null}
    </PageShell>
  );
}
