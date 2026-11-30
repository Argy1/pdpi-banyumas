import { ArrowRight, BadgeCheck, Layers, ShieldCheck, Users } from "lucide-react";
import { SmartLink } from "@/components/pdpi/SmartLink";
import { useManagement, useSiteName } from "@/hooks/use-api";
import { groupByDivision } from "@/lib/pdpi-data-utils";

export function ManagementSection() {
  const name = useSiteName();
  const period = useManagement().data?.period;

  if (!period?.members.length) return null;

  const [core, ...others] = groupByDivision(period.members);

  const cards = [
    {
      group: core.division,
      tone: "from-teal/16 to-teal/4",
      items: core.members.map((member) => ({ key: String(member.id), text: `${member.position}: ${member.name}` })),
    },
    ...(others.length
      ? [
          {
            group: "Bidang Kerja",
            tone: "from-gold/18 to-terra/12",
            items: others.map((group) => ({ key: group.division, text: `${group.division} · ${group.members.length} orang` })),
          },
        ]
      : []),
  ];

  const highlights = [
    {
      icon: ShieldCheck,
      title: `Masa Bakti ${period.label}`,
      desc: period.decreeNumber ? `Disahkan dengan SK Nomor ${period.decreeNumber}.` : "Kepengurusan cabang yang sedang berjalan.",
    },
    { icon: Users, title: `${period.uniqueMembers} Pengurus`, desc: "Menjalankan roda organisasi dan pelayanan anggota." },
    ...(others.length
      ? [{ icon: Layers, title: `${others.length} Bidang Kerja`, desc: "Pembagian tugas agar program berjalan terarah." }]
      : []),
  ];

  return (
    <section id="pengurus" className="relative overflow-hidden bg-white py-24 scroll-mt-28">
      <div className="divider-teal absolute left-0 right-0 top-0" />
      <div className="dot-grid pointer-events-none absolute inset-y-0 right-0 w-1/3 opacity-30" />
      <div className="pointer-events-none absolute -left-12 top-20 h-44 w-44 rounded-full bg-teal/12 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:items-start">
          <div className="space-y-5">
            <span className="section-label">
              <span className="h-px w-5 bg-teal" />
              Kepengurusan
            </span>
            <h2 className="font-display text-3xl font-bold leading-tight text-navy sm:text-[2.15rem]">
              Tim Pengurus {name} Masa Bakti {period.label}
            </h2>
            <p className="text-[15px] leading-relaxed text-slate-brand">
              Struktur kepengurusan dirancang untuk menjaga tata kelola organisasi yang profesional
              sekaligus mempercepat dampak program respirasi di tingkat layanan, pendidikan, dan masyarakat.
            </p>
            <SmartLink
              href="/pengurus"
              className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-navy-light"
            >
              Lihat susunan lengkap
              <ArrowRight size={15} />
            </SmartLink>
          </div>

          <div className="space-y-4">
            {cards.map((card) => (
              <div key={card.group} className={`rounded-3xl border border-slate-200 bg-gradient-to-br ${card.tone} p-5 shadow-soft`}>
                <h3 className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-navy">
                  <BadgeCheck size={15} className="text-teal" aria-hidden />
                  {card.group}
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-dark">
                  {card.items.map((item) => (
                    <li key={item.key} className="rounded-xl border border-white/52 bg-white/72 px-3 py-2">
                      {item.text}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-5 shadow-xs transition-all hover:-translate-y-1 hover:shadow-card"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal/12 text-teal">
                  <Icon size={18} aria-hidden />
                </div>
                <p className="font-display text-lg font-semibold text-navy">{item.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-brand">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
