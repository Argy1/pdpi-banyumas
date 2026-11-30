type InfoTickerProps = {
  items: string[];
  dark?: boolean;
};

export function InfoTicker({ items, dark = false }: InfoTickerProps) {
  const content = [...items, ...items];
  return (
    <div className={`overflow-hidden rounded-2xl border py-2 ${dark ? "border-white/18 bg-white/10" : "border-slate-200 bg-white"}`}>
      <div className="marquee-track flex min-w-max items-center gap-8 px-4">
        {content.map((item, idx) => (
          <span key={`${item}-${idx}`} className={`text-sm ${dark ? "text-white/80" : "text-slate-dark"}`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
