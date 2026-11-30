type PaginationProps = {
  page: number;
  lastPage: number;
  onChange: (page: number) => void;
};

const buttonClass = "rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-dark disabled:opacity-40";

export function Pagination({ page, lastPage, onChange }: PaginationProps) {
  if (lastPage <= 1) return null;

  return (
    <nav aria-label="Halaman" className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3">
      <p className="text-sm text-slate-brand">
        Halaman {page} dari {lastPage}
      </p>
      <div className="flex gap-2">
        <button type="button" disabled={page <= 1} onClick={() => onChange(page - 1)} className={buttonClass}>
          Sebelumnya
        </button>
        <button type="button" disabled={page >= lastPage} onClick={() => onChange(page + 1)} className={buttonClass}>
          Berikutnya
        </button>
      </div>
    </nav>
  );
}
