import { business, hasWhatsApp, whatsappNumber, type Locale } from '../config/business';
import type { Dictionary } from '../i18n/en';

export function whatsappLink(message: string): string | null {
  if (!hasWhatsApp) return null;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function serviceName(id: string, t: Dictionary, locale: Locale): string {
  const custom = business.services.find((s) => s.id === id)?.label?.[locale];
  return custom ?? t.services.items[id]?.name ?? id;
}

export interface QuoteData {
  name: string;
  phone: string;
  year: string;
  make: string;
  model: string;
  service: string;
  details: string;
}

/** Build a clean, readable WhatsApp message from the quote form. */
export function formatQuoteMessage(d: QuoteData, t: Dictionary): string {
  const vehicle = [d.year, d.make, d.model].map((s) => s.trim()).filter(Boolean).join(' ');
  const line = (label: string, value: string) => (value ? `*${label}:* ${value}` : '');
  const fields = [
    line(t.waMsg.name, d.name.trim()),
    line(t.waMsg.phone, d.phone.trim()),
    line(t.waMsg.vehicle, vehicle),
    line(t.waMsg.service, d.service),
    line(t.waMsg.details, d.details.trim()),
  ].filter(Boolean);
  return [t.waMsg.greeting, '', ...fields].join('\n');
}
