import { Clock3, Mail, MapPin, MessageCircle, PhoneCall, UserRound, type LucideIcon } from "lucide-react";
import type { Settings } from "@/lib/api";
import { whatsappUrl } from "@/lib/format";

export type ContactChannel = {
  key: "email" | "phone" | "whatsapp" | "contactPerson" | "address" | "hours";
  icon: LucideIcon;
  label: string;
  value: string;
  href: string | null;
};

const tel = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

/** Hanya saluran yang sudah diisi di panel admin. */
export function contactChannels(settings: Settings | undefined): ContactChannel[] {
  if (!settings) return [];

  const { email, phone, whatsapp, contactPerson, address, postalCode, mapsUrl, serviceHours } = settings;
  const channels: Array<ContactChannel | false> = [
    !!email && { key: "email", icon: Mail, label: "Email Sekretariat", value: email, href: `mailto:${email}` },
    !!phone && { key: "phone", icon: PhoneCall, label: "Telepon", value: phone, href: tel(phone) },
    !!whatsapp && { key: "whatsapp", icon: MessageCircle, label: "WhatsApp", value: whatsapp, href: whatsappUrl(whatsapp) },
    !!contactPerson && {
      key: "contactPerson",
      icon: UserRound,
      label: contactPerson.name ? `Narahubung: ${contactPerson.name}` : "Narahubung",
      value: contactPerson.phone,
      href: whatsappUrl(contactPerson.phone),
    },
    !!address && {
      key: "address",
      icon: MapPin,
      label: "Alamat Sekretariat",
      value: postalCode ? `${address} ${postalCode}` : address,
      href: mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
    },
    !!serviceHours && { key: "hours", icon: Clock3, label: "Jam Layanan", value: serviceHours, href: null },
  ];

  return channels.filter((channel): channel is ContactChannel => channel !== false);
}
