import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  apiGet,
  type DocumentList,
  type EventItem,
  type EventList,
  type Faq,
  type GalleryItem,
  type HomeData,
  type ManagementData,
  type Milestone,
  type NewsDetail,
  type NewsList,
  type ProgramData,
  type Settings,
  type Stat,
  type YoungMember,
} from "@/lib/api";

export const DEFAULT_NAME = "PDPI Cabang Banyumas";

function useGet<T>(path: string, params: Record<string, string> = {}) {
  return useQuery({
    queryKey: [path, params],
    queryFn: () => apiGet<T>(path, params),
    // Selama halaman baru dimuat, hasil sebelumnya tetap tampil.
    placeholderData: keepPreviousData,
  });
}

export const useSettings = () => useQuery({ queryKey: ["/settings"], queryFn: () => apiGet<Settings>("/settings") });

/** Nama cabang untuk judul; memakai nama bawaan selama pengaturan dimuat. */
export function useSiteName() {
  return useSettings().data?.name ?? DEFAULT_NAME;
}

export const useHome = () => useGet<HomeData>("/home");
export const useManagement = () => useGet<ManagementData>("/management");
export const usePrograms = () => useGet<ProgramData>("/programs");
export const useYoungMembers = () => useGet<YoungMember[]>("/young-members");
export const useMilestones = () => useGet<Milestone[]>("/milestones");
export const useFaqs = () => useGet<Faq[]>("/faqs");
export const useGalleries = () => useGet<GalleryItem[]>("/galleries");
export const useStats = (placement: string) => useGet<Stat[]>(`/stats/${placement}`);

export const useEvents = (params: Record<string, string>) => useGet<EventList>("/events", params);
export const useNews = (params: Record<string, string>) => useGet<NewsList>("/news", params);
export const useDocuments = (params: Record<string, string>) => useGet<DocumentList>("/documents", params);

export const useEvent = (slug: string) =>
  useQuery({ queryKey: ["/events", slug], queryFn: () => apiGet<EventItem>(`/events/${encodeURIComponent(slug)}`) });

export const useNewsItem = (slug: string) =>
  useQuery({
    queryKey: ["/news", slug],
    queryFn: () => apiGet<NewsDetail>(`/news/${encodeURIComponent(slug)}`),
    // Tiap pengambilan dihitung sebagai satu pembacaan, jadi tidak diulang saat jendela difokuskan.
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
