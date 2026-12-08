import type { EventItem } from "@/lib/api";

const tones: Record<EventItem["registrationStatus"], string> = {
  open: "bg-senja-pucat text-senja-tua",
  limited: "bg-slamet-pucat text-slamet",
  closed: "bg-kabut text-redup",
};

/** Status pendaftaran dihitung server; acara yang sudah lewat ditandai selesai. */
export function RegistrationBadge({ event }: { event: EventItem }) {
  const label = event.hasEnded ? "Selesai" : `Pendaftaran: ${event.registrationLabel}`;

  return <span className={`cap ${tones[event.hasEnded ? "closed" : event.registrationStatus]}`}>{label}</span>;
}
