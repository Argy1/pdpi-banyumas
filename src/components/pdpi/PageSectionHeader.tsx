type PageSectionHeaderProps = {
  label: string;
  title: string;
  description?: string;
  light?: boolean;
};

export function PageSectionHeader({ label, title, description, light = false }: PageSectionHeaderProps) {
  return (
    <div>
      <span className={light ? "section-label-light" : "section-label"}>
        <span className={`h-px w-5 ${light ? "bg-teal-bright" : "bg-teal"}`} />
        {label}
      </span>
      <h2 className={`mt-3 font-display text-3xl font-bold leading-tight sm:text-[2.25rem] ${light ? "text-white" : "text-navy"}`}>{title}</h2>
      {description ? (
        <p className={`mt-3 max-w-3xl text-sm leading-relaxed sm:text-[15px] ${light ? "text-white/70" : "text-slate-brand"}`}>{description}</p>
      ) : null}
    </div>
  );
}
