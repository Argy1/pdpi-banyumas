import type { EventItem } from "@/lib/api";

const tones: Record<EventItem["registrationStatus"], string> = {
  open: "border-teal/35 bg-teal/12 text-teal",
  limited: "border-gold/38 bg-gold/12 text-gold",
  closed: "border-slate-200 bg-slate-100 text-slate-brand",
};

/** Status pendaftaran dihitung server; acara yang sudah lewat ditandai selesai. */
export function RegistrationBadge({ event }: { event: EventItem }) {
  const label = event.hasEnded ? "Selesai" : `Pendaftaran: ${event.registrationLabel}`;

  return <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${tones[event.registrationStatus]}`}>{label}</span>;
}
