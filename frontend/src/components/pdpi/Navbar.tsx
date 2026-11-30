import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import { useSettings, useSiteName } from "@/hooks/use-api";
import type { NavMenuItem } from "@/types/pdpi";

const navItems: NavMenuItem[] = [
  { label: "Beranda", to: "/" },
  {
    label: "Organisasi",
    children: [
      { label: "Profil PDPI", to: "/tentang" },
      { label: "Sejarah", to: "/tentang/sejarah" },
      { label: "Visi & Misi", to: "/tentang/visi-misi" },
      { label: "AD/ART", to: "/tentang/ad-art" },
      { label: "Mars PDPI", to: "/mars-pdpi" },
    ],
  },
  { label: "Pengurus", to: "/pengurus" },
  { label: "Program", to: "/program" },
  {
    label: "Informasi",
    children: [
      { label: "Event", to: "/event" },
      { label: "Berita", to: "/berita" },
      { label: "Galeri", to: "/galeri" },
    ],
  },
  { label: "Anggota Muda", to: "/anggota-muda" },
  { label: "Dokumen", to: "/dokumen" },
  { label: "Kontak", to: "/kontak" },
];

export function Navbar() {
  const name = useSiteName();
  const settings = useSettings().data;
  const membershipUrl = settings?.membershipUrl;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileSubOpen, setMobileSubOpen] = useState<string | null>(null);
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  // Close on route change
  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
    setMobileSubOpen(null);
  }, [location.pathname]);

  const isChildActive = (children: { to: string }[]) =>
    children.some((c) => location.pathname === c.to);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-slate-300/60 bg-white/94 py-2 shadow-elevated backdrop-blur-xl"
          : "border-b border-slate-300/55 bg-white/82 py-4 shadow-card backdrop-blur-xl"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <NavLink to="/" className="group flex min-w-0 items-center gap-3">
          <div className="relative h-12 w-12 shrink-0 rounded-full bg-white/90 p-1 shadow-soft ring-1 ring-slate-200">
            <img src={settings?.logoUrl ?? "/logo-pdpi.webp"} alt="Logo PDPI" className="h-full w-full rounded-full object-contain" />
          </div>
          <div className="leading-none">
            <p className="font-display text-sm font-bold text-navy">{name}</p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-dark xl:whitespace-nowrap">Perhimpunan Dokter Paru Indonesia</p>
          </div>
        </NavLink>

        <nav ref={dropdownRef} className="hidden shrink-0 items-center xl:flex">
          {navItems.map((item) => {
            if (item.children) {
              const active = isChildActive(item.children);
              const isOpen = openDropdown === item.label;
              return (
                <div key={item.label} className="relative">
                  <button
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                    className={`animated-link flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-2 text-[13px] font-medium transition-colors ${
                      active ? "text-teal" : "text-slate-dark hover:text-teal"
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  <div
                    className={`absolute left-1/2 top-full z-50 mt-2 w-60 -translate-x-1/2 origin-top overflow-hidden rounded-2xl border border-slate-200 bg-white/97 p-2 shadow-elevated backdrop-blur-xl transition-all duration-200 ${
                      isOpen ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"
                    }`}
                  >
                    {item.children.map((child) => (
                      <NavLink
                        key={child.to}
                        to={child.to}
                        onClick={() => setOpenDropdown(null)}
                        className={({ isActive }) =>
                          `block rounded-lg px-3.5 py-2.5 text-sm font-medium transition-all ${
                            isActive
                              ? "bg-teal/10 text-teal"
                              : "text-slate-dark hover:bg-slate-100/80 hover:text-teal"
                          }`
                        }
                      >
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              );
            }
            return (
              <NavLink
                key={item.label}
                to={item.to!}
                className={({ isActive }) =>
                  `animated-link whitespace-nowrap rounded-md px-2.5 py-2 text-[13px] font-medium transition-colors ${
                    isActive ? "text-teal" : "text-slate-dark hover:text-teal"
                  }`
                }
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {membershipUrl ? (
          <a
            href={membershipUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto hidden rounded-lg border border-teal/35 xl:ml-0 px-4 py-2 text-xs font-bold tracking-wide text-teal transition-all hover:border-teal/55 hover:bg-teal/10 md:inline-block"
          >
            KEANGGOTAAN
          </a>
        ) : null}

        <button
          type="button"
          aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={mobileOpen}
          className="p-2 text-slate-dark transition-colors hover:text-teal xl:hidden"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className={`overflow-hidden px-5 transition-all duration-300 sm:px-8 xl:hidden ${mobileOpen ? "max-h-[calc(100dvh-6rem)] overflow-y-auto pt-3 opacity-100" : "invisible max-h-0 opacity-0"}`}>
        <div className="glass-card-light rounded-2xl border border-slate-200/70 p-4">
          <nav className="flex flex-col">
            {navItems.map((item) => {
              if (item.children) {
                const isOpen = mobileSubOpen === item.label;
                const active = isChildActive(item.children);
                return (
                  <div key={item.label}>
                    <button
                      onClick={() => setMobileSubOpen(isOpen ? null : item.label)}
                      className={`flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
                        active ? "bg-teal/10 text-teal" : "text-slate-dark hover:bg-slate-100/80 hover:text-teal"
                      }`}
                    >
                      {item.label}
                      <ChevronDown size={16} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    <div className={`overflow-hidden transition-all duration-200 ${isOpen ? "max-h-96" : "max-h-0"}`}>
                      <div className="ml-3 mt-1 flex flex-col border-l border-slate-200 pl-2">
                        {item.children.map((child) => (
                          <NavLink
                            key={child.to}
                            to={child.to}
                            onClick={() => setMobileOpen(false)}
                            className={({ isActive }) =>
                              `rounded-lg px-3 py-2 text-sm transition-all ${
                                isActive ? "text-teal" : "text-slate-dark hover:text-teal"
                              }`
                            }
                          >
                            {child.label}
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }
              return (
                <NavLink
                  key={item.label}
                  to={item.to!}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
                    location.pathname === item.to ? "bg-teal/10 text-teal" : "text-slate-dark hover:bg-slate-100/80 hover:text-teal"
                  }`}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
          {membershipUrl ? (
            <div className="mt-4 border-t border-slate-200 pt-4">
              <a
                href={membershipUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl border border-teal/35 py-2.5 text-center text-xs font-bold text-teal"
              >
                KEANGGOTAAN
              </a>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
