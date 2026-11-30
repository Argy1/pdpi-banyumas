import { useEffect, useMemo, useState } from "react";
import { ArrowRight, CalendarDays, ChevronLeft, ChevronRight, ClipboardList, FileText, Image, Mail, Newspaper, type LucideIcon, Users } from "lucide-react";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { useSettings, useSiteName } from "@/hooks/use-api";
import type { HeroCard } from "@/lib/api";

/** Dipakai selama admin belum membuat kartu geser sendiri. */
const defaultCards: HeroCard[] = [
  { title: "Pengurus", subtitle: "Susunan Pengurus", description: "Daftar lengkap pengurus masa bakti berjalan.", url: "/pengurus", imageUrl: null },
  { title: "Event", subtitle: "Agenda Kegiatan Ilmiah", description: "Kalender seminar, workshop, dan pengabdian cabang.", url: "/event", imageUrl: null },
  { title: "Berita", subtitle: "Editorial dan Publikasi", description: "Kabar organisasi dan ringkasan kegiatan.", url: "/berita", imageUrl: null },
  { title: "Kontak", subtitle: "Hubungi Sekretariat", description: "Terhubung langsung ke sekretariat cabang.", url: "/kontak", imageUrl: null },
];

const pageIcons: Record<string, LucideIcon> = {
  "/pengurus": Users,
  "/program": ClipboardList,
  "/event": CalendarDays,
  "/berita": Newspaper,
  "/galeri": Image,
  "/dokumen": FileText,
  "/kontak": Mail,
};

/** Latar kartu tanpa foto, bergantian menurut urutannya. */
const cardGradients = [
  "bg-gradient-to-br from-teal via-navy to-navy-dark",
  "bg-gradient-to-br from-navy-light via-navy to-teal",
  "bg-gradient-to-br from-gold/78 via-navy to-navy-dark",
  "bg-gradient-to-br from-terra/78 via-navy to-navy-dark",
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
  const name = useSiteName();
  const settings = useSettings().data;
  const cards = settings?.heroCards.length ? settings.heroCards : defaultCards;
  // Posisi tidak dibatasi jumlah kartu, sehingga tiap kartu di layar punya kunci tetap
  // saat bergeser dan transisi CSS-nya berjalan.
  const [position, setPosition] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const isPaused = isHovered || isFocused;

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setPosition((prev) => prev + 1);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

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
      const cardPosition = position + slotIndex - centerSlot;
      const cardIndex = ringIndex(cardPosition, cards.length);
      return { slot, card: cards[cardIndex], cardIndex, cardPosition };
    });
  }, [position, isMobile, cards]);

  const prev = () => setPosition((current) => current - 1);
  const next = () => setPosition((current) => current + 1);

  return (
    <section id="beranda" className="relative overflow-hidden bg-navy">
      {/* Identitas cabang di tengah, di atas gambar utama */}
      <div className="relative z-20 w-full border-b border-navy/10 bg-white px-4 pt-24 pb-8 shadow-soft sm:px-8 sm:pt-28">
        <div className="container mx-auto text-center">
          <div className="mb-4 flex items-center justify-center gap-4 md:gap-6">
            <img
              src={settings?.logoUrl ?? "/logo-pdpi.webp"}
              alt="Logo Perhimpunan Dokter Paru Indonesia"
              className="h-16 w-16 rounded-full border-4 border-white bg-white object-contain shadow-elevated md:h-20 md:w-20 lg:h-24 lg:w-24"
            />
            <div className="text-left">
              <h1 className="font-display text-2xl font-bold leading-none text-navy md:text-3xl lg:text-4xl">
                {name}
              </h1>
              <p className="mt-1 text-sm font-medium text-slate-brand md:text-base lg:text-lg">
                Perhimpunan Dokter Paru Indonesia
              </p>
              <p className="mt-0.5 text-xs italic text-amber-700 md:text-sm lg:text-base">
                {settings?.englishName ?? "Indonesian Society of Respirology"}
              </p>
            </div>
          </div>
          <p className="text-xs font-semibold italic text-amber-700 md:text-sm lg:text-base">
            {settings?.tagline}
          </p>
        </div>
      </div>

      {/* Background image area below branding */}
      <div className="relative min-h-[72vh] overflow-hidden pb-40 pt-10 lg:min-h-[78vh] lg:pb-44">
        <div className="absolute inset-0">
          {settings?.heroImageUrl ? (
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `url("${settings.heroImageUrl}")`,
                filter: "brightness(1.18) contrast(1.18) saturate(1.1)",
              }}
            />
          ) : (
            <div className="bg-hero-gradient absolute inset-0">
              <div className="contour absolute inset-0 opacity-24" />
            </div>
          )}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,hsl(217_58%_10%_/_0.18)_0%,hsl(217_58%_10%_/_0.32)_55%,hsl(217_58%_10%_/_0.7)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_120%,hsl(220_65%_8%_/_0.45),transparent_72%)]" />
        </div>

        <div className="absolute inset-x-0 bottom-3 mx-auto z-10 w-full px-1 lg:bottom-5">
        <div
          className="relative mx-auto h-[360px] w-full overflow-hidden md:h-[390px]"
          style={{ perspective: "1300px" }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        >
          {viewportCards.map(({ card, slot, cardIndex, cardPosition }) => {
            const Icon = pageIcons[card.url] ?? ArrowRight;

            return (
              <SmartLink
                key={cardPosition}
                href={card.url}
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
              >
                <div className="relative h-full w-full overflow-hidden rounded-[24px]">
                  {card.imageUrl ? (
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url("${card.imageUrl}")` }} />
                  ) : (
                    <div className={`absolute inset-0 ${cardGradients[cardIndex % cardGradients.length]}`} />
                  )}
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,hsl(217_58%_12%_/_0.12),hsl(217_58%_12%_/_0.72))]" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_14%,hsl(0_0%_100%_/_0.35),transparent_35%)]" />

                  <div className="absolute left-4 right-4 top-4 flex items-start justify-between">
                    <span className="rounded-full border border-white/45 bg-white/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                      {card.title}
                    </span>
                    <div className="rounded-lg border border-white/35 bg-white/20 p-1.5">
                      <Icon size={13} className="text-white" />
                    </div>
                  </div>

                  <div className="absolute inset-x-4 bottom-5 rounded-2xl border border-white/20 bg-black/18 p-3.5 backdrop-blur-[3px]">
                    <p className="font-display text-[1.18rem] font-bold leading-tight text-white">{card.subtitle || card.title}</p>
                    {card.description ? <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-white/82">{card.description}</p> : null}
                  </div>
                </div>
              </SmartLink>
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
