import { SearchX } from "lucide-react";

type EmptyStateProps = {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center">
      <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
        <SearchX size={20} />
      </div>
      <p className="mt-3 font-display text-2xl font-bold text-navy">{title}</p>
      <p className="mx-auto mt-2 max-w-xl text-sm text-slate-brand">{description}</p>
      {actionLabel && onAction ? (
        <button onClick={onAction} className="mt-4 rounded-xl bg-navy px-4 py-2 text-sm font-semibold text-white">
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}
