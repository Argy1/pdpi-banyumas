import { Link } from "react-router-dom";
import { PageShell } from "@/components/pdpi/PageShell";
import { BidangMotif } from "@/components/pdpi/Motif";

const NotFound = () => (
  <PageShell title="Halaman tidak ditemukan">
    <BidangMotif className="h-40 w-full lg:h-52" />
    <div className="wadah py-12">
      <p className="font-judul text-6xl font-extrabold text-soga">404</p>
      <h1 className="mt-3 text-4xl">Halaman tidak ditemukan</h1>
      <p className="mt-3 max-w-[48ch] text-redup">Alamat yang Anda buka tidak tersedia atau sudah dipindahkan.</p>
      <Link to="/" className="tombol tombol-kunyit mt-7">
        Kembali ke Beranda
      </Link>
    </div>
  </PageShell>
);

export default NotFound;
