import type { ReactNode } from "react";
import { Loader2, WifiOff } from "lucide-react";

export function LoadingState({ label = "Memuat data…" }: { label?: string }) {
  return (
    <div role="status" className="flex items-center justify-center gap-3 rounded-2xl bg-abu px-6 py-10 text-redup">
      <Loader2 size={20} className="animate-spin text-wedelan motion-reduce:animate-none" aria-hidden />
      {label}
    </div>
  );
}

export function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div role="alert" className="rounded-2xl border-2 border-garis bg-white px-6 py-9">
      <WifiOff size={26} className="text-merah" aria-hidden />
      <p className="mt-3 font-judul text-2xl font-extrabold text-wulung">Data belum bisa dimuat</p>
      <p className="mt-2 max-w-[52ch] text-redup">Periksa sambungan internet Anda, lalu coba lagi.</p>
      <button type="button" onClick={onRetry} className="tombol tombol-wulung mt-5">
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
