import { Link } from "react-router-dom";
import { PageShell } from "@/components/pdpi/PageShell";

const NotFound = () => (
  <PageShell title="Halaman tidak ditemukan">
    <section className="relative overflow-hidden bg-hero-gradient px-5 py-24 text-center sm:px-8 sm:py-32">
      <div className="contour absolute inset-0 opacity-20" />
      <div className="relative mx-auto max-w-2xl">
        <p className="font-display text-6xl font-bold text-gold-light">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">Halaman tidak ditemukan</h1>
        <p className="mt-3 text-sm leading-relaxed text-white/72 sm:text-base">
          Alamat yang Anda buka tidak tersedia atau sudah dipindahkan.
        </p>
        <Link to="/" className="mt-7 inline-flex rounded-xl bg-white px-5 py-3 text-sm font-semibold text-navy">
          Kembali ke Beranda
        </Link>
      </div>
    </section>
  </PageShell>
);

export default NotFound;
