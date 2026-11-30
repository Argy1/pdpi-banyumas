import { ArrowRight, FileText, Music2, UserRound } from "lucide-react";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { useManagement } from "@/hooks/use-api";

const menuItems = [
  {
    title: "AD/ART",
    desc: "Anggaran Dasar dan Rumah Tangga",
    href: "/tentang/ad-art",
    icon: FileText,
    tone: "text-teal",
    bg: "bg-teal/10",
  },
  {
    title: "Mars PDPI",
    desc: "Lagu kebanggaan organisasi",
    href: "/mars-pdpi",
    icon: Music2,
    tone: "text-gold",
    bg: "bg-gold/12",
  },
  {
    title: "Pengurus",
    desc: "Susunan pengurus cabang",
    href: "/pengurus",
    icon: UserRound,
    tone: "text-teal",
    bg: "bg-teal/10",
  },
];

export function MenuFiturSection() {
  const period = useManagement().data?.period;
  const items = menuItems.map((item) =>
    item.href === "/pengurus" && period ? { ...item, desc: `Susunan pengurus masa bakti ${period.label}` } : item,
  );

  return (
    <section className="relative overflow-hidden bg-white py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="space-y-4">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <SmartLink
                key={item.title}
                href={item.href}
                className="group flex items-center justify-between rounded-3xl border border-slate-200 bg-[#f8fbfa] px-5 py-5 shadow-soft transition-all hover:-translate-y-0.5 hover:border-teal/35"
              >
                <div className="flex items-center gap-4">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${item.bg} ${item.tone}`}>
                    <Icon size={21} />
                  </div>
                  <div>
                    <p className="font-display text-2xl font-bold text-navy leading-none">{item.title}</p>
                    <p className="mt-1 text-[1.15rem] text-slate-brand">{item.desc}</p>
                  </div>
                </div>

                <ArrowRight className="text-teal transition-transform duration-200 group-hover:translate-x-1" size={24} />
              </SmartLink>
            );
          })}
        </div>
      </div>
    </section>
  );
}
