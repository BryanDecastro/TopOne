/** Page title and description per language (shared by the build-time SEO tags and the live page). */
import { business, type Locale } from '../config/business';
import en, { type Dictionary } from '../i18n/en';
import pt from '../i18n/pt';
import es from '../i18n/es';

const dicts: Record<Locale, Dictionary> = { en, pt, es };

/** "Deerfield Beach, FL" once the city is configured, otherwise empty. */
const place = () => {
  const { city, region } = business.address;
  return city.trim() ? [city.trim(), region.trim()].filter(Boolean).join(', ') : '';
};

export function seoTitle(locale: Locale): string {
  const m = dicts[locale].meta;
  const p = place();
  return `${business.name} | ${m.title}${p ? ` ${m.inCity.replace('{city}', p)}` : ''}`;
}

export function seoDescription(locale: Locale): string {
  const m = dicts[locale].meta;
  const p = place();
  return m.description.replace('{where}', p ? m.inCity.replace('{city}', p) : m.allInOne);
}
