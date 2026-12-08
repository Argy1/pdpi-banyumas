type EmptyStateProps = {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="rounded-3xl bg-kabut px-6 py-10 text-malam sm:px-9">
      <p className="font-judul text-2xl font-extrabold tracking-tight">{title}</p>
      <p className="mt-2 max-w-[52ch] text-redup">{description}</p>
      {actionLabel && onAction ? (
        <button type="button" onClick={onAction} className="tombol tombol-malam mt-5">
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}
