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
      <div role="status">
        <CheckCircle2 size={34} className="text-kunyit" aria-hidden />
        <p className="mt-3 font-judul text-2xl font-extrabold">Pesan berhasil dikirim</p>
        <p className="mt-1.5 text-white/82">Sekretariat akan menindaklanjuti melalui email yang Anda tulis.</p>
        <button
          type="button"
          onClick={() => {
            send.reset();
            setFields(empty);
            setStep(1);
          }}
          className="tombol tombol-kunyit mt-5"
        >
          Kirim Pesan Baru
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <h2 className="text-[1.9rem]">Kirim pesan ke sekretariat</h2>

      <div className="mt-4 flex gap-2.5">
        {[1, 2].map((number) => (
          <button
            key={number}
            type="button"
            aria-current={step === number ? "step" : undefined}
            disabled={number === 2 && !isStepOneValid}
            onClick={() => setStep(number)}
            className={`rounded-full px-4 py-1.5 text-sm font-bold disabled:opacity-52 ${
              step === number ? "bg-kunyit text-wulung" : "border-2 border-white/38 text-white"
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
        <div className="mt-5 grid gap-3">
          <select aria-label="Topik pesan" value={topic} onChange={(e) => setTopic(e.target.value)} className="isian">
            {contactTopics.map((item) => (
              <option key={item.value} value={item.value}>
                Topik: {item.label}
              </option>
            ))}
          </select>
          <input value={fields.name} onChange={set("name")} name="name" autoComplete="name" maxLength={150} aria-label="Nama lengkap" placeholder="Nama lengkap" className="isian" />
          <input value={fields.email} onChange={set("email")} type="email" name="email" autoComplete="email" maxLength={255} aria-label="Email aktif" placeholder="Email aktif" className="isian" />
          <button type="submit" disabled={!isStepOneValid} className="tombol tombol-kunyit">
            Lanjut ke Langkah 2
          </button>
        </div>
      ) : (
        <div className="mt-5 grid gap-3">
          <textarea
            aria-label="Isi pesan"
            rows={6}
            maxLength={3000}
            value={fields.message}
            onChange={set("message")}
            placeholder="Jelaskan kebutuhan Anda secara singkat dan jelas (minimal 10 karakter)..."
            className="isian"
          />
          <p className="text-sm text-white/82">Nama, email, dan pesan Anda hanya dipakai sekretariat untuk menindaklanjuti.</p>
          {send.isError ? (
            <ul role="alert" className="rounded-xl bg-white px-4 py-3 font-bold text-merah">
              {errorMessages(send.error).map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          ) : null}
          <div className="flex flex-wrap gap-2.5">
            <button type="button" onClick={() => setStep(1)} className="tombol tombol-terang">
              Kembali
            </button>
            <button type="submit" disabled={!isStepTwoValid || send.isPending} className="tombol tombol-kunyit">
              {send.isPending ? <Loader2 size={17} className="animate-spin motion-reduce:animate-none" aria-hidden /> : <MessageSquare size={17} aria-hidden />}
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
    <div id="faq" className="space-y-4">
      <h2 className="text-[2rem]">Pertanyaan yang sering diajukan</h2>
      <FilterBar query={query} onQueryChange={setQuery} queryPlaceholder="Cari pertanyaan..." />
      {filtered.length === 0 ? (
        <EmptyState title="Pertanyaan tidak ditemukan" description="Coba gunakan kata kunci lain." />
      ) : (
        <div>
          {filtered.map((item) => (
            <article key={item.id} className="border-b-2 border-garis py-5">
              <h3 className="font-isi text-[1.1rem] font-bold">{item.question}</h3>
              <p className="mt-1.5 max-w-[68ch] whitespace-pre-line text-redup">{item.answer}</p>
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
          title: "Hubungi sekretariat",
          description: `Keanggotaan, kerja sama, dokumen, dan kegiatan ${name}.`,
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Kontak" }],
          stats,
          secondaryCta: faqs.length ? { label: "Lihat tanya jawab", href: "#faq" } : undefined,
        }}
      />

      <div className={`wadah grid gap-8 pb-12 ${channels.length ? "xl:grid-cols-[1.15fr_0.85fr]" : ""}`}>
        <div id="form-kontak" className="di-gelap relative overflow-hidden rounded-3xl bg-wedelan p-6 text-white sm:p-8">
          <ContactForm />
        </div>

        {channels.length ? (
          <ul>
            {channels.map((channel) => (
              <li key={channel.key} className="flex items-start gap-4 border-b-2 border-garis py-4 first:pt-0">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-soga text-white">
                  <channel.icon size={20} aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-sm text-redup">{channel.label}</p>
                  {channel.href ? (
                    <SmartLink href={channel.href} className="font-bold underline-offset-4 [overflow-wrap:anywhere] hover:text-wedelan hover:underline">
                      {channel.value}
                    </SmartLink>
                  ) : (
                    <p className="font-bold">{channel.value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {faqs.length ? (
        <SectionShell>
          <FaqList items={faqs} />
        </SectionShell>
      ) : null}
    </PageShell>
  );
}
