export type FilterOption = {
  label: string;
  value: string;
};

export type SortOption = {
  label: string;
  value: string;
};

export type ResultItem = {
  id: string;
  title: string;
  category?: string;
  date?: string;
  status?: string;
};

export type PdpiHref = `/${string}` | `#${string}` | `mailto:${string}` | `tel:${string}` | `http${string}`;

export type NavMenuChild = {
  label: string;
  to: `/${string}`;
};

export type NavMenuItem = {
  label: string;
  to?: `/${string}`;
  children?: NavMenuChild[];
};

export type AnggotaMudaItem = {
  id: string;
  nama: string;
  alumniS1: string;
  masukPPDS: string;
  foto: string;
};

export type PageHeroConfig = {
  label: string;
  title: string;
  description: string;
  breadcrumbs: Array<{ label: string; href?: string }>;
  stats?: Array<{ label: string; value: number; suffix?: string }>;
  cta?: { label: string; href: PdpiHref };
  secondaryCta?: { label: string; href: PdpiHref };
};
