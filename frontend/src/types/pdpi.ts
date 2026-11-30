export type FilterOption = {
  label: string;
  value: string;
};

export type SortOption = {
  label: string;
  value: string;
};

export type PdpiHref = `/${string}` | `#${string}` | `mailto:${string}` | `tel:${string}` | `http${string}`;

export type PageHeroConfig = {
  title: string;
  description: string;
  breadcrumbs: Array<{ label: string; href?: string }>;
  stats?: Array<{ label: string; value: number; suffix?: string | null; isYear?: boolean }>;
  cta?: { label: string; href: PdpiHref };
  secondaryCta?: { label: string; href: PdpiHref };
};
