type PaginationProps = {
  page: number;
  lastPage: number;
  onChange: (page: number) => void;
};

export function Pagination({ page, lastPage, onChange }: PaginationProps) {
  if (lastPage <= 1) return null;

  return (
    <nav aria-label="Halaman" className="flex flex-wrap items-center justify-between gap-3 pt-2">
      <p className="tabular-nums text-redup">
        Halaman {page} dari {lastPage}
      </p>
      <div className="flex gap-2.5">
        <button type="button" disabled={page <= 1} onClick={() => onChange(page - 1)} className="tombol tombol-garis">
          Sebelumnya
        </button>
        <button type="button" disabled={page >= lastPage} onClick={() => onChange(page + 1)} className="tombol tombol-garis">
          Berikutnya
        </button>
      </div>
    </nav>
  );
}
