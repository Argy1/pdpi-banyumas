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
  cta?: { label: string; href: PdpiHref };
  secondaryCta?: { label: string; href: PdpiHref };
};
