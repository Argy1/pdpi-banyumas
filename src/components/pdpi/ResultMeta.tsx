type ResultMetaProps = {
  total: number;
  shown: number;
  label?: string;
};

export function ResultMeta({ total, shown, label = "hasil" }: ResultMetaProps) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-brand">
      <p>
        Menampilkan <span className="font-semibold text-slate-dark">{shown}</span> dari{" "}
        <span className="font-semibold text-slate-dark">{total}</span> {label}
      </p>
    </div>
  );
}
