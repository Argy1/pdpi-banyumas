import { BidangMotif } from "@/components/pdpi/Motif";

type EmptyStateProps = {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
};

/** Keadaan kosong digambar sebagai kain yang belum dibatik: pita motif lalu bidang polos. */
export function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="overflow-hidden rounded-2xl border-2 border-garis bg-white">
      <BidangMotif className="h-16 w-full" />
      <div className="px-6 py-8">
        <p className="font-judul text-2xl font-extrabold">{title}</p>
        <p className="mt-2 max-w-[52ch] text-redup">{description}</p>
        {actionLabel && onAction ? (
          <button type="button" onClick={onAction} className="tombol tombol-wulung mt-5">
            {actionLabel}
          </button>
        ) : null}
      </div>
    </div>
  );
}
