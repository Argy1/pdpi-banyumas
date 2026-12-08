import { Link } from "react-router-dom";
import { PageShell, RuangMenu } from "@/components/pdpi/PageShell";

const NotFound = () => (
  <PageShell title="Halaman tidak ditemukan">
    <RuangMenu />
    <div className="wadah py-20 lg:py-28">
      <p className="font-judul text-7xl font-extrabold tracking-tight text-slamet">404</p>
      <h1 className="mt-3 text-4xl">Halaman tidak ditemukan</h1>
      <p className="mt-3 max-w-[48ch] text-redup">Alamat yang Anda buka tidak tersedia atau sudah dipindahkan.</p>
      <Link to="/" className="tombol tombol-senja mt-7">
        Kembali ke Beranda
      </Link>
    </div>
  </PageShell>
);

export default NotFound;
