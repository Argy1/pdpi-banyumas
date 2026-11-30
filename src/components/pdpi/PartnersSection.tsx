const partners = [
  { name: "IDI Wilayah Surakarta", abbr: "IDI" },
  { name: "Universitas Sebelas Maret", abbr: "UNS" },
  { name: "RSUD Dr. Moewardi", abbr: "RSDM" },
  { name: "Dinkes Kota Surakarta", abbr: "DINKES" },
  { name: "PDPI Pusat", abbr: "PDPI" },
  { name: "FK Universitas Muhammadiyah Surakarta", abbr: "FKUMS" },
  { name: "RS PKU Muhammadiyah Surakarta", abbr: "RSPKU" },
  { name: "WHO Indonesia", abbr: "WHO" },
];

export function PartnersSection() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-white py-16 lg:py-20">
      <div className="pointer-events-none absolute left-0 top-0 h-[220px] w-[220px] rounded-full bg-teal/7 blur-[80px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-9 text-center">
          <span className="section-label">
            <span className="h-px w-6 bg-teal" />
            Partner dan Afiliasi
            <span className="h-px w-6 bg-teal" />
          </span>
          <p className="mt-2 text-sm text-slate-brand">Bersama institusi kesehatan, pendidikan, dan organisasi profesi terkemuka.</p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {partners.map((partner, index) => (
            <article key={partner.name} className="card-hover-sm rounded-xl border border-border bg-ivory p-4 text-center transition-all duration-200 hover:border-teal/35">
              <div className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-white">
                <span className={`text-[10px] font-black tracking-tight ${index % 2 === 0 ? "text-navy" : "text-teal"}`}>{partner.abbr}</span>
              </div>
              <p className="text-[11px] leading-snug text-slate-light">{partner.name}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
