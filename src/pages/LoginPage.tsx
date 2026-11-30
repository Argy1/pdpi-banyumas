import { useMemo, useState } from "react";
import { CheckCircle2, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import { PageShell } from "@/components/pdpi/PageShell";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState(false);

  const emailValid = /\S+@\S+\.\S+/.test(email);
  const passwordValid = password.trim().length >= 6;
  const canSubmit = emailValid && passwordValid;

  const feedback = useMemo(() => {
    if (!touched) return "";
    if (!emailValid) return "Format email belum valid.";
    if (!passwordValid) return "Password minimal 6 karakter.";
    return "";
  }, [emailValid, passwordValid, touched]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched(true);
    if (!canSubmit) return;
    setSubmitted(true);
  };

  return (
    <PageShell>
      <section className="relative overflow-hidden bg-hero-gradient px-5 py-16 sm:px-8 sm:py-20">
        <div className="contour absolute inset-0 opacity-20" />
        <div className="pointer-events-none absolute -left-20 top-10 h-56 w-56 rounded-full bg-teal/25 blur-[95px]" />
        <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-gold/20 blur-[105px]" />

        <div className="relative mx-auto max-w-6xl">
          <p className="section-label-light">
            <span className="h-px w-5 bg-teal-bright" />
            Login Anggota
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold text-white sm:text-[3rem]">
            Akses Portal Internal PDPI Cabang Surakarta
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            Masuk dengan akun resmi untuk mengakses informasi personal, pembaruan kegiatan, dan kanal kolaborasi anggota.
          </p>

          <div className="mt-8 grid gap-6 lg:grid-cols-[6fr_6fr]">
            <article className="rounded-3xl border border-white/18 bg-white/10 p-6 shadow-elevated backdrop-blur-md">
              <h2 className="font-display text-2xl font-bold text-white">Masuk Akun</h2>
              <p className="mt-1 text-sm text-white/75">UI-only login untuk tahap awal pengembangan.</p>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="mt-5 grid gap-3.5">
                  <label className="text-xs font-semibold uppercase tracking-[0.12em] text-white/80">Email</label>
                  <div className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3">
                    <Mail size={15} className="text-teal-bright" />
                    <input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onBlur={() => setTouched(true)}
                      placeholder="nama@email.com"
                      className="w-full bg-transparent py-2.5 text-sm text-white placeholder:text-white/60 focus:outline-none"
                    />
                  </div>

                  <label className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-white/80">Password</label>
                  <div className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3">
                    <LockKeyhole size={15} className="text-gold-light" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onBlur={() => setTouched(true)}
                      placeholder="Minimal 6 karakter"
                      className="w-full bg-transparent py-2.5 text-sm text-white placeholder:text-white/60 focus:outline-none"
                    />
                  </div>

                  {feedback ? <p className="text-xs font-semibold text-gold-light">{feedback}</p> : null}

                  <button
                    type="submit"
                    className="mt-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-navy transition-all hover:-translate-y-0.5 disabled:opacity-50"
                    disabled={!canSubmit && touched}
                  >
                    LOGIN
                  </button>
                </form>
              ) : (
                <div className="mt-6 rounded-2xl border border-white/20 bg-white/10 p-5">
                  <CheckCircle2 size={28} className="text-teal-bright" />
                  <p className="mt-2 font-display text-2xl font-bold text-white">Login berhasil</p>
                  <p className="mt-1 text-sm text-white/80">
                    Sesi demo aktif. Anda tetap berada di halaman login sesuai kebutuhan revisi.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setTouched(false);
                    }}
                    className="mt-4 rounded-xl border border-white/30 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    Login Ulang
                  </button>
                </div>
              )}
            </article>

            <article className="rounded-3xl border border-white/12 bg-navy/60 p-6 shadow-card backdrop-blur-sm">
              <p className="section-label-light">
                <span className="h-px w-5 bg-teal-bright" />
                Keamanan
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">Portal dengan desain modern dan nyaman</h3>
              <div className="mt-5 grid gap-3">
                {[
                  "Tampilan responsif desktop dan mobile",
                  "Validasi form dasar untuk email dan password",
                  "Feedback visual sukses/gagal yang jelas",
                ].map((item) => (
                  <div key={item} className="rounded-xl border border-white/10 bg-white/8 p-3.5 text-sm text-white/85">
                    <span className="inline-flex items-center gap-2">
                      <ShieldCheck size={14} className="text-teal-bright" />
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
