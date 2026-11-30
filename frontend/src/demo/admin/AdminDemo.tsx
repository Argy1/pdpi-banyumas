// Panel admin tiruan untuk presentasi. Tidak ada server dan tidak ada pemeriksaan
// kata sandi; panel asli (Filament) tetap memakai akun dan kata sandi sungguhan.
import { useEffect, useState, type FormEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Link, NavLink, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { ExternalLink, LayoutDashboard, LogOut, Mail, Menu, RotateCcw, Settings, X, type LucideIcon } from "lucide-react";
import { DashboardPage } from "@/demo/admin/DashboardPage";
import { MessagesPage } from "@/demo/admin/MessagesPage";
import { ResourcePage } from "@/demo/admin/ResourcePage";
import { SettingsPage } from "@/demo/admin/SettingsPage";
import { resources } from "@/demo/admin/resources";
import { input, plainButton, primaryButton } from "@/demo/admin/ui";
import { resetState, useDemoState } from "@/demo/store";

const SESI = "pdpi-demo-masuk";

function sudahMasuk() {
  try {
    return sessionStorage.getItem(SESI) === "1";
  } catch {
    return false;
  }
}

function Brand() {
  return (
    <span className="flex items-center gap-3">
      <img src="/logo-pdpi.webp" alt="" className="h-10 w-10 rounded-full bg-white" />
      <span className="leading-tight">
        <span className="block text-sm font-bold">PDPI Banyumas</span>
        <span className="block text-xs opacity-72">Panel admin</span>
      </span>
    </span>
  );
}

function Login({ onEnter }: { onEnter: () => void }) {
  // Isian sengaja tidak disimpan dan tidak dikirim ke mana pun.
  const submit = (event: FormEvent) => {
    event.preventDefault();
    onEnter();
  };

  return (
    <main className="grid min-h-screen place-items-center bg-gradient-to-br from-navy-dark via-navy to-navy-light p-4">
      <form onSubmit={submit} autoComplete="off" noValidate className="w-full max-w-sm rounded-3xl bg-white p-7 shadow-xl">
        <div className="flex flex-col items-center text-center">
          <img src="/logo-pdpi.webp" alt="" className="h-20 w-20 rounded-full" />
          <p className="mt-3 text-sm font-bold text-navy">PDPI Banyumas</p>
          <h1 className="mt-1 font-display text-3xl font-bold text-navy">Masuk</h1>
        </div>
        <label className="mt-6 block text-sm font-medium text-navy">
          Alamat email
          <input type="text" inputMode="email" autoComplete="off" className={`${input} mt-1`} />
        </label>
        <label className="mt-4 block text-sm font-medium text-navy">
          Kata sandi
          <input type="password" autoComplete="new-password" className={`${input} mt-1`} />
        </label>
        <button type="submit" className={`${primaryButton} mt-6 w-full py-2.5`}>
          Masuk
        </button>
        <p className="mt-4 rounded-lg bg-ivory p-3 text-center text-xs text-slate-dark">
          Versi demo: isi apa saja, atau langsung tekan Masuk. Jangan memakai kata sandi asli.
        </p>
        <Link to="/" className="mt-4 block text-center text-sm font-semibold text-teal hover:underline">
          Kembali ke web
        </Link>
      </form>
    </main>
  );
}

function MenuLink({ to, label, icon: Icon, badge, end }: { to: string; label: string; icon: LucideIcon; badge?: number; end?: boolean }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${isActive ? "bg-teal/38 font-semibold text-white" : "text-white/78 hover:bg-white/6 hover:text-teal-bright"}`
      }
    >
      <Icon size={17} className="text-teal-bright" aria-hidden />
      {label}
      {badge ? <span className="ml-auto rounded-full bg-gold-light px-2 text-xs font-bold text-navy">{badge}</span> : null}
    </NavLink>
  );
}

function Shell({ onLeave }: { onLeave: () => void }) {
  const { messages } = useDemoState();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  // Mengubah angka ini memuat ulang isi halaman setelah data dikembalikan.
  const [version, setVersion] = useState(0);
  const unread = messages.filter((item) => item.status === "baru").length;

  useEffect(() => setOpen(false), [pathname]);

  const reset = () => {
    resetState();
    setVersion((value) => value + 1);
    navigate("/admin");
  };

  return (
    <div className="min-h-screen bg-ivory lg:flex">
      {open && <button type="button" aria-label="Tutup menu" className="fixed inset-0 z-30 bg-black/52 lg:hidden" onClick={() => setOpen(false)} />}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 flex-col overflow-y-auto bg-navy-dark text-white lg:sticky lg:top-0 lg:flex lg:h-screen ${open ? "flex" : "hidden"}`}
      >
        <div className="flex items-center justify-between border-b border-white/12 p-4">
          <Brand />
          <button type="button" aria-label="Tutup menu" className="lg:hidden" onClick={() => setOpen(false)}>
            <X size={20} aria-hidden />
          </button>
        </div>
        <nav aria-label="Menu admin" className="space-y-1 p-3">
          <MenuLink to="/admin" end label="Dasbor" icon={LayoutDashboard} />
          <MenuLink to="/admin/pesan" label="Pesan Masuk" icon={Mail} badge={unread} />
          <MenuLink to="/admin/pengaturan" label="Pengaturan Cabang" icon={Settings} />
          {(["Konten", "Organisasi", "Beranda"] as const).map((group) => (
            <div key={group} className="pt-3">
              <p className="px-3 pb-1 text-xs font-semibold text-white/58">{group}</p>
              {resources
                .filter((resource) => resource.group === group)
                .map((resource) => (
                  <MenuLink key={resource.slug} to={`/admin/${resource.slug}`} label={resource.label} icon={resource.icon} />
                ))}
            </div>
          ))}
        </nav>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="flex flex-wrap items-center gap-2 border-b border-ivory-deep bg-white px-4 py-3 sm:px-6">
          <button type="button" aria-label="Buka menu" className="rounded-lg p-2 text-navy lg:hidden" onClick={() => setOpen(true)}>
            <Menu size={20} aria-hidden />
          </button>
          <p className="mr-auto rounded-full bg-gold-light/38 px-3 py-1 text-xs font-semibold text-navy">
            Mode demo: perubahan hanya tersimpan di browser ini
          </p>
          <button type="button" className={plainButton} onClick={reset}>
            <RotateCcw size={15} aria-hidden />
            <span className="sr-only sm:not-sr-only">Data awal</span>
          </button>
          <Link to="/" className={plainButton}>
            <ExternalLink size={15} aria-hidden />
            <span className="sr-only sm:not-sr-only">Lihat web</span>
          </Link>
          <button type="button" className={plainButton} onClick={onLeave}>
            <LogOut size={15} aria-hidden />
            <span className="sr-only sm:not-sr-only">Keluar</span>
          </button>
        </header>

        <main key={version} className="mx-auto max-w-7xl p-4 sm:p-6">
          <Routes>
            <Route index element={<DashboardPage />} />
            <Route path="pesan" element={<MessagesPage />} />
            <Route path="pengaturan" element={<SettingsPage />} />
            {resources.map((resource) => (
              <Route key={resource.slug} path={resource.slug} element={<ResourcePage key={resource.slug} resource={resource} />} />
            ))}
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function AdminDemo() {
  const [masuk, setMasuk] = useState(sudahMasuk);
  const queryClient = useQueryClient();
  const data = useDemoState();

  useEffect(() => {
    document.title = "Admin (demo) | PDPI Banyumas";
  });

  // Simpanan halaman publik dibuang tiap data berubah, supaya web menampilkan isi terbaru.
  useEffect(() => {
    queryClient.removeQueries();
  }, [data, queryClient]);

  const ubah = (nilai: boolean) => {
    try {
      if (nilai) sessionStorage.setItem(SESI, "1");
      else sessionStorage.removeItem(SESI);
    } catch {
      // Tanpa penyimpanan, status masuk bertahan selama halaman terbuka.
    }
    setMasuk(nilai);
  };

  return masuk ? <Shell onLeave={() => ubah(false)} /> : <Login onEnter={() => ubah(true)} />;
}
