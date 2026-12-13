/** Page title and description per language (shared by the build-time SEO tags and the live page). */
import { business, type Locale } from '../config/business';
import en, { type Dictionary } from '../i18n/en';
import pt from '../i18n/pt';
import es from '../i18n/es';

const dicts: Record<Locale, Dictionary> = { en, pt, es };

export function seoTitle(locale: Locale): string {
  const m = dicts[locale].meta;
  const city = business.address.city.trim();
  return `${business.name} | ${m.title}${city ? ` ${m.inCity.replace('{city}', city)}` : ''}`;
}

export function seoDescription(locale: Locale): string {
  return dicts[locale].meta.description;
}
