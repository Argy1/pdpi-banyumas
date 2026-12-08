type ResultMetaProps = {
  total: number;
  shown: number;
  label?: string;
};

export function ResultMeta({ total, shown, label = "hasil" }: ResultMetaProps) {
  return (
    <p className="tabular-nums text-redup">
      Menampilkan <span className="font-bold text-malam">{shown}</span> dari <span className="font-bold text-malam">{total}</span> {label}
    </p>
  );
}
