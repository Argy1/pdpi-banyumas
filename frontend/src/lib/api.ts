// Bentuk data dan pemanggilan API publik Laravel (/api/v1).

export type Stat = { label: string; value: number; suffix: string | null };

export type Settings = {
  name: string;
  shortName: string | null;
  englishName: string | null;
  tagline: string | null;
  foundedYear: number | null;
  coverageArea: string | null;
  address: string | null;
  postalCode: string | null;
  mapsUrl: string | null;
  email: string | null;
  phone: string | null;
  whatsapp: string | null;
  serviceHours: string | null;
  contactPerson: { name: string | null; phone: string } | null;
  social: { instagram: string | null; facebook: string | null; youtube: string | null; x: string | null };
  membershipUrl: string | null;
  /** Daftar anggota cabang di Direktori PDPI; null berarti tautannya disembunyikan. */
  directoryUrl: string | null;
  /** Foto kepala halaman; kosong memakai bawaan web. */
  hero: { imageUrl: string | null; credit: string | null };
  /** Halaman popup menurut urutan di admin: sambutan ketua dan pengumuman. */
  popups: Popup[];
  logoUrl: string | null;
  chairman: {
    name: string | null;
    photoUrl: string | null;
    greetingTitle: string | null;
    greeting: string | null;
    quote: string | null;
  };
  history: string | null;
  vision: string | null;
  mission: string[];
  mars: { audioUrl: string | null; scoreUrl: string | null };
};

export type Popup = {
  id: number;
  /** "sambutan": teks kiri, foto kanan (foto dan nama dari chairman). "gambar": pengumuman bergambar. */
  layout?: "gambar" | "sambutan";
  title: string | null;
  imageUrl: string | null;
  text: string | null;
  buttonLabel: string | null;
  buttonUrl: string | null;
};

export type Slide = {
  id: number;
  title: string;
  subtitle?: string | null;
  imageUrl: string;
  mobileImageUrl: string | null;
  linkUrl: string | null;
  /** Hanya ada bila linkUrl diisi. */
  buttonLabel?: string | null;
  /** Judul dan teks pendamping ditulis di atas gambar; mati untuk poster yang sudah bertulisan. */
  showTitle?: boolean;
  /** Poster bertulisan: ditampilkan utuh, tidak dipotong mengikuti bingkai. */
  showWhole: boolean;
};

export type ProgramStatus = "berjalan" | "rencana" | "selesai";

export type Program = {
  id: number;
  title: string;
  pillar: string;
  status: ProgramStatus;
  statusLabel: string;
  output: string | null;
  outcome: string | null;
  beneficiary: string | null;
};

export type RoadmapItem = {
  id: number;
  year: number;
  quarter: number;
  status: ProgramStatus;
  statusLabel: string;
  task: string;
};

export type EventItem = {
  slug: string;
  title: string;
  category: string;
  categoryLabel: string;
  format: string;
  formatLabel: string;
  city: string | null;
  venue: string | null;
  startsAt: string;
  endsAt: string | null;
  quota: number | null;
  skp: number | null;
  posterUrl: string | null;
  hasEnded: boolean;
  registrationStatus: "open" | "limited" | "closed";
  registrationLabel: string;
  registrationUrl: string | null;
  description?: string | null;
};

export type NewsItem = {
  slug: string;
  title: string;
  category: string;
  categoryLabel: string;
  excerpt: string;
  coverUrl: string | null;
  author: string | null;
  publishedAt: string | null;
};

export type NewsDetail = NewsItem & { bodyHtml: string };

export type DocumentItem = {
  id: number;
  title: string;
  category: string;
  categoryLabel: string;
  fileType: string | null;
  fileSize: number | null;
  version: string | null;
  date: string;
  downloadUrl: string;
};

export type GalleryItem = {
  id: number;
  title: string;
  category: string | null;
  /** Sampul album (foto pertama). */
  imageUrl: string;
  /** Semua foto album sesuai urutan tampil, termasuk sampul. */
  photos: string[];
  takenOn: string | null;
};

export type Partner = {
  id: number;
  name: string;
  abbreviation: string | null;
  logoUrl: string | null;
  url: string | null;
};

export type ManagementMember = {
  id: number;
  name: string;
  position: string;
  division: string;
  photoUrl: string | null;
};

export type ManagementPeriod = {
  label: string;
  startYear: number;
  endYear: number;
  decreeNumber: string | null;
  decreeIssuer: string | null;
  decreeDate: string | null;
  decreeUrl: string | null;
  uniqueMembers: number;
  members: ManagementMember[];
};

export type YoungMember = {
  id: number;
  name: string;
  undergraduateSchool: string | null;
  ppdsStartedOn: string | null;
  photoUrl: string | null;
};

export type Milestone = { id: number; year: number; description: string };

export type Faq = { id: number; question: string; answer: string; tag: string | null };

export type HomeData = {
  slides: Slide[];
  stats: Stat[];
  events: EventItem[];
  news: NewsItem[];
  documents: DocumentItem[];
  galleries: GalleryItem[];
  partners: Partner[];
};

export type Paged<T> = { data: T[]; meta: { total: number; page: number; lastPage: number } };

export type EventList = Paged<EventItem> & { facets: { cities: string[] }; stats: Stat[] };
export type NewsList = Paged<NewsItem> & { featured: NewsItem | null; stats: Stat[] };
export type DocumentList = Paged<DocumentItem> & { facets: { types: string[]; years: string[] }; stats: Stat[] };
export type ManagementData = { period: ManagementPeriod | null; stats: Stat[] };
export type ProgramData = { programs: Program[]; roadmap: RoadmapItem[] };

export type ContactPayload = {
  topic: string;
  name: string;
  email: string;
  message: string;
  /** Umpan untuk robot; selalu kosong bila diisi manusia. */
  website: string;
};

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    /** Pesan per kolom dari validasi Laravel. */
    readonly errors: Record<string, string[]> = {},
  ) {
    super(message);
    this.name = "ApiError";
  }
}

const BASE = "/api/v1";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${BASE}${path}`, { ...init, headers: { Accept: "application/json", ...init?.headers } });
  } catch {
    throw new ApiError("Tidak bisa terhubung ke server.", 0);
  }

  const body = await response.json().catch(() => null);

  if (!response.ok || body === null) {
    throw new ApiError(body?.message ?? "Server tidak menjawab dengan benar.", response.status, body?.errors);
  }

  return body as T;
}

/** Parameter kosong dan "all" tidak dikirim. */
export function apiGet<T>(path: string, params: Record<string, string> = {}): Promise<T> {
  const query = new URLSearchParams(Object.entries(params).filter(([, value]) => value !== "" && value !== "all"));
  const suffix = query.toString();

  return request<T>(suffix ? `${path}?${suffix}` : path);
}

export function sendContact(payload: ContactPayload): Promise<{ sent: boolean }> {
  return request("/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}
