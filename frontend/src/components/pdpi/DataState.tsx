import type { ReactNode } from "react";
import { Loader2, WifiOff } from "lucide-react";

export function LoadingState({ label = "Memuat data…" }: { label?: string }) {
  return (
    <div role="status" className="flex items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-10 text-sm text-slate-brand">
      <Loader2 size={18} className="animate-spin text-teal motion-reduce:animate-none" aria-hidden />
      {label}
    </div>
  );
}

export function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div role="alert" className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center">
      <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
        <WifiOff size={20} aria-hidden />
      </div>
      <p className="mt-3 font-display text-2xl font-bold text-navy">Data belum bisa dimuat</p>
      <p className="mx-auto mt-2 max-w-xl text-sm text-slate-brand">Periksa sambungan internet Anda, lalu coba lagi.</p>
      <button type="button" onClick={onRetry} className="mt-4 rounded-xl bg-navy px-4 py-2 text-sm font-semibold text-white">
        Coba lagi
      </button>
    </div>
  );
}

type QueryViewProps<T> = {
  query: { data: T | undefined; isError: boolean; refetch: () => unknown };
  children: (data: T) => ReactNode;
};

/** Menampilkan keadaan memuat atau gagal; isi baru tampil setelah datanya ada. */
export function QueryView<T>({ query, children }: QueryViewProps<T>) {
  if (query.data !== undefined) return <>{children(query.data)}</>;
  if (query.isError) return <ErrorState onRetry={() => query.refetch()} />;
  return <LoadingState />;
}
