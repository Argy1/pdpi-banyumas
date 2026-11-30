import type { FilterOption, SortOption } from "@/types/pdpi";

type FilterBarProps = {
  query: string;
  onQueryChange: (value: string) => void;
  queryPlaceholder?: string;
  filters?: Array<{
    key: string;
    label: string;
    options: FilterOption[];
    value: string;
    onChange: (value: string) => void;
  }>;
  sortOptions?: SortOption[];
  sortValue?: string;
  onSortChange?: (value: string) => void;
  onReset?: () => void;
};

export function FilterBar({
  query,
  onQueryChange,
  queryPlaceholder = "Cari...",
  filters = [],
  sortOptions = [],
  sortValue,
  onSortChange,
  onReset,
}: FilterBarProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-5">
        <input
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder={queryPlaceholder}
          aria-label={queryPlaceholder}
          className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-dark focus:border-teal/45 focus:outline-none"
        />

        {filters.map((filter) => (
          <select
            key={filter.key}
            aria-label={filter.label}
            value={filter.value}
            onChange={(e) => filter.onChange(e.target.value)}
            className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-dark focus:border-teal/45 focus:outline-none"
          >
            {filter.options.map((option) => (
              <option key={option.value} value={option.value}>
                {filter.label}: {option.label}
              </option>
            ))}
          </select>
        ))}

        {sortOptions.length && sortValue && onSortChange ? (
          <select
            aria-label="Urutkan"
            value={sortValue}
            onChange={(e) => onSortChange(e.target.value)}
            className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-dark focus:border-teal/45 focus:outline-none"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                Urutkan: {option.label}
              </option>
            ))}
          </select>
        ) : null}

        {onReset ? (
          <button
            onClick={onReset}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-dark transition-all hover:border-teal/35 hover:text-teal"
          >
            Reset Filter
          </button>
        ) : null}
      </div>
    </div>
  );
}
