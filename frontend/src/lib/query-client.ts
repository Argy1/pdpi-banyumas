import { QueryClient } from "@tanstack/react-query";
import { ApiError } from "@/lib/api";

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Cukup pendek supaya perubahan di panel admin segera terlihat.
        staleTime: 15_000,
        // Data yang memang tidak ada tidak perlu dicoba ulang.
        retry: (failures, error) => failures < 1 && !(error instanceof ApiError && error.status >= 400 && error.status < 500),
      },
    },
  });
}
