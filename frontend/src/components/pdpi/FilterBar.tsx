import { Search } from "lucide-react";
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
    <div className="rounded-2xl bg-kabut p-3 sm:p-4">
      <label className="relative block">
        <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-redup" aria-hidden />
        <input
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder={queryPlaceholder}
          aria-label={queryPlaceholder}
          className="isian pl-11"
        />
      </label>

      {filters.length || sortOptions.length || onReset ? (
        <div className="mt-2.5 flex flex-wrap gap-2.5">
          {filters.map((filter) => (
            <select
              key={filter.key}
              aria-label={filter.label}
              value={filter.value}
              onChange={(e) => filter.onChange(e.target.value)}
              className="isian flex-1 basis-[11rem]"
            >
              {filter.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {filter.label}: {option.label}
                </option>
              ))}
            </select>
          ))}

          {sortOptions.length && sortValue && onSortChange ? (
            <select aria-label="Urutkan" value={sortValue} onChange={(e) => onSortChange(e.target.value)} className="isian flex-1 basis-[11rem]">
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  Urutkan: {option.label}
                </option>
              ))}
            </select>
          ) : null}

          {onReset ? (
            <button type="button" onClick={onReset} className="tombol tombol-garis">
              Reset Filter
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
