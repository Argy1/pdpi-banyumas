// Semua waktu ditampilkan menurut zona Indonesia bagian barat, apa pun zona perangkat pengunjung.
const TIME_ZONE = "Asia/Jakarta";

const dateFormat = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: TIME_ZONE });
const timeFormat = new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit", timeZone: TIME_ZONE });

export function formatDate(value: string | null | undefined) {
  return value ? dateFormat.format(new Date(value)) : "";
}

const monthYearFormat = new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric", timeZone: TIME_ZONE });

export function formatMonthYear(value: string) {
  return monthYearFormat.format(new Date(value));
}

/** Contoh: "5 Januari 2027, 08.00 WIB", atau rentang bila acaranya punya waktu selesai. */
export function formatSchedule(startsAt: string, endsAt: string | null) {
  const start = new Date(startsAt);
  const startDate = dateFormat.format(start);
  const startTime = timeFormat.format(start);

  if (!endsAt) return `${startDate}, ${startTime} WIB`;

  const end = new Date(endsAt);
  const endDate = dateFormat.format(end);
  const endTime = timeFormat.format(end);

  return startDate === endDate
    ? `${startDate}, ${startTime}–${endTime} WIB`
    : `${startDate}, ${startTime} WIB – ${endDate}, ${endTime} WIB`;
}

export function formatFileSize(bytes: number | null) {
  if (!bytes) return "";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toLocaleString("id-ID", { maximumFractionDigits: 1 })} MB`;
}

/** Teks panjang dari panel admin: baris kosong atau pergantian baris menjadi paragraf. */
export function paragraphs(text: string | null | undefined) {
  return (text ?? "")
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
}

/** Nomor lokal (08…) menjadi tautan WhatsApp internasional. */
export function whatsappUrl(phone: string) {
  const digits = phone.replace(/\D/g, "").replace(/^0/, "62");
  return `https://wa.me/${digits}`;
}

const dayFormat = new Intl.DateTimeFormat("id-ID", { day: "2-digit", timeZone: TIME_ZONE });
const monthFormat = new Intl.DateTimeFormat("id-ID", { month: "short", timeZone: TIME_ZONE });

/** Tanggal dan bulan terpisah untuk kartu kalender. */
export function calendarParts(value: string) {
  const date = new Date(value);
  return { day: dayFormat.format(date), month: monthFormat.format(date).toUpperCase() };
}

export function eventPlace(event: { venue: string | null; city: string | null; format: string }) {
  const place = [event.venue, event.city].filter(Boolean).join(", ");
  return place || (event.format === "online" ? "Daring" : "Lokasi menyusul");
}

const shortFormat = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", timeZone: TIME_ZONE });

/** Tanggal pendek untuk baris agenda, misalnya "21 Jan". */
export function shortDate(value: string) {
  return shortFormat.format(new Date(value));
}
