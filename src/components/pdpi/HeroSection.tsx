import { useEffect, useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, Mail, Newspaper, type LucideIcon, Users } from "lucide-react";
import type { PdpiHref } from "@/types/pdpi";

const HERO_BG_SURAKARTA = "/assets/keraton-solo.jpg";

type HeroCarouselItem = {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
  href: PdpiHref;
  image: string;
  icon: LucideIcon;
  badge: string;
};

const carouselItems: HeroCarouselItem[] = [
  {
    id: "pengurus",
    title: "Pengurus",
    subtitle: "Susunan Pengurus SK 141",
    desc: "Daftar lengkap pengurus masa bakti 2025-2028 sesuai SK resmi.",
    href: "/pengurus",
    image: "/assets/carousel-pengurus.jpg",
    icon: Users,
    badge: "Kepengurusan",
  },
  {
    id: "event",
    title: "Event",
    subtitle: "Agenda Kegiatan Ilmiah",
    desc: "Kalender seminar, workshop, dan pengabdian terbaru cabang.",
    href: "/event",
    image: "/assets/carousel-event.jpg",
    icon: CalendarDays,
    badge: "Kegiatan",
  },
  {
    id: "berita",
    title: "Berita",
    subtitle: "Editorial dan Publikasi",
    desc: "Kabar organisasi, ringkasan kegiatan, dan pembaruan kebijakan.",
    href: "/berita",
    image: "/assets/carousel-berita.jpg",
    icon: Newspaper,
    badge: "Update",
  },
  {
    id: "kontak",
    title: "Kontak",
    subtitle: "Hubungi Sekretariat",
    desc: "Terhubung langsung ke sekretariat PDPI Cabang Surakarta.",
    href: "/kontak",
    image: "/assets/carousel-kontak.jpg",
    icon: Mail,
    badge: "Respon Cepat",
  },
];

const desktopSlots = [
  { percent: 2, scale: 0.58, y: 34, rotateY: 62, opacity: 0.2, blur: 1.6, z: 5 },
  { percent: 16, scale: 0.72, y: 24, rotateY: 44, opacity: 0.48, blur: 1, z: 12 },
  { percent: 32, scale: 0.87, y: 12, rotateY: 22, opacity: 0.8, blur: 0.25, z: 24 },
  { percent: 50, scale: 1, y: 0, rotateY: 0, opacity: 1, blur: 0, z: 40 },
  { percent: 68, scale: 0.87, y: 12, rotateY: -22, opacity: 0.8, blur: 0.25, z: 24 },
  { percent: 84, scale: 0.72, y: 24, rotateY: -44, opacity: 0.48, blur: 1, z: 12 },
  { percent: 98, scale: 0.58, y: 34, rotateY: -62, opacity: 0.2, blur: 1.6, z: 5 },
];

const mobileSlots = [
  { percent: 10, scale: 0.74, y: 18, rotateY: 38, opacity: 0.52, blur: 0.85, z: 12 },
  { percent: 50, scale: 1, y: 0, rotateY: 0, opacity: 1, blur: 0, z: 32 },
  { percent: 90, scale: 0.74, y: 18, rotateY: -38, opacity: 0.52, blur: 0.85, z: 12 },
];

function ringIndex(index: number, total: number) {
  return ((index % total) + total) % total;
}

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % carouselItems.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const viewportCards = useMemo(() => {
    const slots = isMobile ? mobileSlots : desktopSlots;
    const centerSlot = Math.floor(slots.length / 2);

    return slots.map((slot, slotIndex) => {
      const relative = slotIndex - centerSlot;
      const cardIndex = ringIndex(activeIndex + relative, carouselItems.length);
      return { slot, card: carouselItems[cardIndex], slotIndex };
    });
  }, [activeIndex, isMobile]);

  const prev = () => setActiveIndex((prevIndex) => ringIndex(prevIndex - 1, carouselItems.length));
  const next = () => setActiveIndex((prevIndex) => ringIndex(prevIndex + 1, carouselItems.length));

  return (
    <section id="beranda" className="relative overflow-hidden bg-navy">
      {/* Top centered branding (klikpdpi style) */}
      <div className="relative z-20 w-full border-b border-navy/10 bg-white px-4 pt-24 pb-8 shadow-soft sm:px-8 sm:pt-28">
        <div className="container mx-auto text-center">
          <div className="mb-4 flex items-center justify-center gap-4 md:gap-6">
            <img
              src="/assets/logo-pdpi.jpg"
              alt="Logo Perhimpunan Dokter Paru Indonesia"
              className="h-16 w-16 rounded-full border-4 border-white object-cover shadow-elevated md:h-20 md:w-20 lg:h-24 lg:w-24"
            />
            <div className="text-left">
              <h1 className="font-display text-2xl font-bold leading-none text-navy md:text-3xl lg:text-4xl">
                PDPI Cabang Surakarta
              </h1>
              <p className="mt-1 text-sm font-medium text-slate-brand md:text-base lg:text-lg">
                Perhimpunan Dokter Paru Indonesia
              </p>
              <p className="mt-0.5 text-xs italic text-amber-700 md:text-sm lg:text-base">
                Indonesia Society of Respirology (ISR)
              </p>
            </div>
          </div>
          <p className="text-xs font-semibold italic text-amber-700 md:text-sm lg:text-base">
            Professional • Dignity • Proactive • Integrity
          </p>
        </div>
      </div>

      {/* Background image area below branding */}
      <div className="relative min-h-[72vh] overflow-hidden pb-40 pt-10 lg:min-h-[78vh] lg:pb-44">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${HERO_BG_SURAKARTA})`,
              filter: "brightness(1.18) contrast(1.18) saturate(1.1)",
            }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,hsl(217_58%_10%_/_0.18)_0%,hsl(217_58%_10%_/_0.32)_55%,hsl(217_58%_10%_/_0.7)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_120%,hsl(220_65%_8%_/_0.45),transparent_72%)]" />
        </div>

        <div className="absolute inset-x-0 bottom-3 mx-auto z-10 w-full px-1 lg:bottom-5">
        <div className="relative mx-auto h-[360px] w-full overflow-hidden md:h-[390px]" style={{ perspective: "1300px" }}>
          {viewportCards.map(({ card, slot, slotIndex }) => {
            const Icon = card.icon;

            return (
              <a
                key={`${card.id}-${slotIndex}-${activeIndex}`}
                href={card.href}
                className="absolute top-0 block h-[300px] w-[196px] -translate-x-1/2 rounded-[24px] border border-white/25 shadow-elevated transition-all duration-700 md:h-[336px] md:w-[232px] lg:h-[350px] lg:w-[246px]"
                style={{
                  left: `${slot.percent}%`,
                  transform: `translateX(-50%) translateY(${slot.y}px) rotateY(${slot.rotateY}deg) rotateX(1.5deg) scale(${slot.scale})`,
                  opacity: slot.opacity,
                  filter: `blur(${slot.blur}px) saturate(${slot.scale > 0.9 ? 1.05 : 0.9})`,
                  zIndex: slot.z,
                  transformStyle: "preserve-3d",
                  transitionDuration: "820ms",
                  transitionTimingFunction: "cubic-bezier(0.21,0.8,0.24,1)",
                }}
                onMouseEnter={() => setActiveIndex(carouselItems.findIndex((it) => it.id === card.id))}
              >
                <div className="relative h-full w-full overflow-hidden rounded-[24px]">
                  <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${card.image})` }} />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,hsl(217_58%_12%_/_0.12),hsl(217_58%_12%_/_0.72))]" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_14%,hsl(0_0%_100%_/_0.35),transparent_35%)]" />

                  <div className="absolute left-4 right-4 top-4 flex items-start justify-between">
                    <span className="rounded-full border border-white/45 bg-white/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                      {card.badge}
                    </span>
                    <div className="rounded-lg border border-white/35 bg-white/20 p-1.5">
                      <Icon size={13} className="text-white" />
                    </div>
                  </div>

                  <div className="absolute inset-x-4 bottom-5 rounded-2xl border border-white/20 bg-black/18 p-3.5 backdrop-blur-[3px]">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-bright">{card.title}</p>
                    <p className="mt-1 font-display text-[1.18rem] font-bold leading-tight text-white">{card.subtitle}</p>
                    <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-white/82">{card.desc}</p>
                  </div>
                </div>
              </a>
            );
          })}

          <button
            type="button"
            onClick={prev}
            className="absolute left-3 top-1/2 z-30 -translate-y-1/2 rounded-full border border-white/45 bg-white/75 p-2 text-navy shadow-soft backdrop-blur-sm transition-all hover:scale-105 hover:bg-white md:left-6"
            aria-label="Sebelumnya"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={next}
            className="absolute right-3 top-1/2 z-30 -translate-y-1/2 rounded-full border border-white/45 bg-white/75 p-2 text-navy shadow-soft backdrop-blur-sm transition-all hover:scale-105 hover:bg-white md:right-6"
            aria-label="Berikutnya"
          >
            <ChevronRight size={20} />
          </button>

          <div className="absolute inset-x-0 bottom-0 z-[2] h-20 bg-[linear-gradient(180deg,transparent,hsl(220_65%_8%_/_0.5))]" />
        </div>
      </div>
      </div>
    </section>
  );
}
