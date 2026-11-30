import { ArrowRight, Calendar, Clock, MapPin, Users } from "lucide-react";

const featuredEvent = {
  category: "Simposium Regional",
  title: "Forum Respirasi Surakarta 2026: Integrasi Layanan Paru dari Primer hingga Rujukan",
  desc: "Pertemuan ilmiah lintas rumah sakit dan institusi pendidikan untuk membahas strategi layanan respirasi berbasis data dan kolaborasi jejaring.",
  date: "24-25 April 2026",
  day: "24",
  month: "APR",
  time: "08.00 - 16.30 WIB",
  location: "Surakarta Medical Convention Hall",
  participants: "300 peserta",
  skp: "10 SKP IDI",
  tags: ["TB", "PPOK", "Asma", "Kanker Paru"],
};

const sideEvents = [
  {
    category: "Workshop",
    title: "Workshop Spirometri dan Interpretasi Klinis",
    date: "7 Mei 2026",
    location: "RSUD Dr. Moewardi, Surakarta",
    quota: "50 peserta",
  },
  {
    category: "Seminar",
    title: "Seminar Update Tata Laksana Kanker Paru",
    date: "18 Mei 2026",
    location: "FK Universitas Sebelas Maret",
    quota: "180 peserta",
  },
  {
    category: "Pengabdian",
    title: "Skrining Paru Komunitas Pesisir",
    date: "30 Mei 2026",
    location: "Kabupaten Lamongan",
    quota: "Terbuka umum",
  },
];

export function EventsSection() {
  return (
    <section id="event" className="relative overflow-hidden bg-ivory py-24 lg:py-28">
      <div className="divider-teal absolute left-0 right-0 top-0" />
      <div className="pointer-events-none absolute right-0 top-16 h-[280px] w-[280px] rounded-full bg-teal/8 blur-[90px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="section-label">
              <span className="h-px w-5 bg-teal" />
              Upcoming Events
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-navy sm:text-[2.1rem]">Agenda kegiatan mendatang</h2>
          </div>
          <a href="#event" className="animated-link inline-flex items-center gap-2 text-sm font-semibold text-teal hover:text-teal-light">
            Semua Event
            <ArrowRight size={14} />
          </a>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <article className="card-hover relative overflow-hidden rounded-3xl bg-navy shadow-elevated lg:col-span-3">
            <div className="relative h-52 bg-gradient-to-br from-navy via-navy-light to-teal">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,hsl(168_62%_58%_/_0.30),transparent_42%),radial-gradient(circle_at_78%_70%,hsl(40_68%_56%_/_0.25),transparent_42%)]" />
              <div className="absolute left-4 top-4 rounded-full bg-teal px-3 py-1 text-xs font-bold text-white">{featuredEvent.category}</div>
              <div className="absolute right-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-bold text-navy">{featuredEvent.skp}</div>
            </div>
            <div className="grid gap-4 p-6 md:grid-cols-[88px_1fr] md:gap-5">
              <div className="panel-premium rounded-2xl px-3 py-3 text-center">
                <p className="font-display text-3xl font-bold text-navy">{featuredEvent.day}</p>
                <p className="text-xs font-bold tracking-[0.16em] text-teal">{featuredEvent.month}</p>
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-2xl font-bold leading-snug text-white">{featuredEvent.title}</h3>
                <p className="text-sm leading-relaxed text-white/65">{featuredEvent.desc}</p>

                <div className="grid gap-2.5 text-xs text-white/70 sm:grid-cols-2">
                  <span className="inline-flex items-center gap-2">
                    <Calendar size={13} className="text-teal-bright" />
                    {featuredEvent.date}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Clock size={13} className="text-gold" />
                    {featuredEvent.time}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <MapPin size={13} className="text-terra-light" />
                    {featuredEvent.location}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Users size={13} className="text-teal-bright" />
                    {featuredEvent.participants}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {featuredEvent.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/75">
                      {tag}
                    </span>
                  ))}
                </div>

                <a href="/event" className="sheen-hover inline-flex items-center gap-2 rounded-xl bg-teal px-5 py-2.5 text-sm font-semibold text-white shadow-teal transition-all hover:-translate-y-0.5 hover:bg-teal-light">
                  Daftar Sekarang
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </article>

          <div className="flex flex-col gap-4 lg:col-span-2">
            {sideEvents.map((item) => (
              <article key={item.title} className="card-hover-sm group rounded-2xl border border-border bg-white p-5 shadow-soft">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <span className="rounded-full bg-ivory px-2.5 py-1 text-[11px] font-semibold text-navy">{item.category}</span>
                  <span className="text-[11px] text-slate-light">{item.date}</span>
                </div>
                <h4 className="text-sm font-semibold leading-snug text-navy transition-colors group-hover:text-teal">{item.title}</h4>
                <p className="mt-2 text-xs text-slate-brand">{item.location}</p>
                <p className="mt-1 text-xs text-slate-light">{item.quota}</p>
                <a href="/event" className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-teal transition-colors hover:text-teal-light">
                  Detail event
                  <ArrowRight size={12} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
