import type { DayKey, OpeningHours } from '../config/business';

export const DAY_ORDER: DayKey[] = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
export const SCHEMA_DAYS: Record<DayKey, string> = {
  Mo: 'Monday', Tu: 'Tuesday', We: 'Wednesday', Th: 'Thursday', Fr: 'Friday', Sa: 'Saturday', Su: 'Sunday',
};

function dayName(d: DayKey, locale: string) {
  // 2024-01-01 is a Monday
  const date = new Date(Date.UTC(2024, 0, 1 + DAY_ORDER.indexOf(d)));
  return date.toLocaleDateString(locale, { weekday: 'short', timeZone: 'UTC' });
}

export function formatDays(days: DayKey[], locale: string) {
  const idx = days.map((d) => DAY_ORDER.indexOf(d)).sort((a, b) => a - b);
  const consecutive = idx.length > 2 && idx.every((v, i) => i === 0 || v === idx[i - 1] + 1);
  if (consecutive) return `${dayName(DAY_ORDER[idx[0]], locale)} – ${dayName(DAY_ORDER[idx[idx.length - 1]], locale)}`;
  return idx.map((i) => dayName(DAY_ORDER[i], locale)).join(', ');
}

export function formatTime(hhmm: string, locale: string) {
  const [h, m] = hhmm.split(':').map(Number);
  return new Date(Date.UTC(2024, 0, 1, h, m)).toLocaleTimeString(locale, { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' });
}

export const formatRange = (h: OpeningHours, locale: string) => `${formatTime(h.opens, locale)} – ${formatTime(h.closes, locale)}`;
