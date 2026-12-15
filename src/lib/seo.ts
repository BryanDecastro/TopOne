/**
 * Builds SEO tags + AutoRepair JSON-LD from the business config.
 * Runs at BUILD time (imported by vite.config.ts) so crawlers see static tags.
 * Only configured (verified) fields are emitted.
 */
import { business, enabledServices, hasAddress, hasHours, hasPhone } from '../config/business';
import en from '../i18n/en';
import type { Locale } from '../config/business';
import { seoDescription, seoTitle } from './seoText';
import { SCHEMA_DAYS } from './hours';
import { privacyText } from '../i18n/privacy';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const abs = (path: string) => (!path ? '' : /^https?:\/\//.test(path) ? path : business.siteUrl ? `${business.siteUrl}${path.startsWith('/') ? '' : '/'}${path}` : '');


export function buildJsonLd(locale: Locale = 'en') {
  const a = business.address;
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    name: business.name,
    description: seoDescription(locale),
    sameAs: [business.social.instagram.url, business.social.facebook, business.social.tiktok, business.social.youtube].filter(Boolean),
  };
  if (business.siteUrl) data.url = business.siteUrl;
  const logo = abs(business.logo.src);
  if (logo) data.logo = logo;
  const image = abs(business.images.og || business.images.hero);
  if (image) data.image = image;
  if (hasPhone) data.telephone = business.phone.e164;
  if (business.email) data.email = business.email;
  if (hasAddress) {
    data.address = Object.fromEntries(
      Object.entries({
        '@type': 'PostalAddress',
        streetAddress: a.street,
        addressLocality: a.city,
        addressRegion: a.region,
        postalCode: a.postalCode,
        addressCountry: a.country,
      }).filter(([, v]) => v),
    );
  }
  if (business.geo) data.geo = { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng };
  if (business.maps.link) data.hasMap = business.maps.link;
  if (hasHours) {
    data.openingHoursSpecification = business.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days.map((d) => SCHEMA_DAYS[d]),
      opens: h.opens,
      closes: h.closes,
    }));
  }
  // Services are only published in structured data once confirmed by the owner.
  if (business.servicesConfirmed) {
    data.hasOfferCatalog = {
      '@type': 'OfferCatalog',
      name: 'Services',
      itemListElement: enabledServices.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.label?.en ?? en.services.items[s.id]?.name ?? s.id },
      })),
    };
  }
  // Reviews/ratings are intentionally NOT emitted: Google ignores self-served LocalBusiness review markup.
  return data;
}

const LOCALES: Locale[] = ['en', 'pt', 'es'];
const HREFLANG: Record<Locale, string> = { en: 'en', pt: 'pt-BR', es: 'es' };
const OG_LOCALE: Record<Locale, string> = { en: 'en_US', pt: 'pt_BR', es: 'es_ES' };
export const HTML_LANG = HREFLANG;
export const localePath = (l: Locale) => (l === 'en' ? '/' : `/${l}/`);
const pageUrl = (l: Locale) => (business.siteUrl ? `${business.siteUrl}${localePath(l)}` : '');

export function buildHeadTags(locale: Locale = 'en') {
  const og = abs(business.images.og);
  const title = seoTitle(locale);
  const description = seoDescription(locale);
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(business.name)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:locale" content="${OG_LOCALE[locale]}" />`,
    ...LOCALES.filter((l) => l !== locale).map((l) => `<meta property="og:locale:alternate" content="${OG_LOCALE[l]}" />`),
    `<meta name="twitter:card" content="${og ? 'summary_large_image' : 'summary'}" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
  ];
  if (business.siteUrl) {
    tags.push(`<link rel="canonical" href="${pageUrl(locale)}" />`, `<meta property="og:url" content="${pageUrl(locale)}" />`);
    // Tell search engines the three pages are the same content in different languages.
    for (const l of LOCALES) tags.push(`<link rel="alternate" hreflang="${HREFLANG[l]}" href="${pageUrl(l)}" />`);
    tags.push(`<link rel="alternate" hreflang="x-default" href="${pageUrl('en')}" />`);
  }
  if (og) tags.push(`<meta property="og:image" content="${og}" />`, `<meta property="og:image:width" content="1200" />`, `<meta property="og:image:height" content="630" />`, `<meta name="twitter:image" content="${og}" />`);
  if (business.images.hero) tags.push(`<link rel="preload" as="image" href="${business.images.hero}" fetchpriority="high" />`);
  tags.push(`<script type="application/ld+json">${JSON.stringify(buildJsonLd(locale)).replace(/</g, '\\u003c')}</script>`);
  return tags.join('\n    ');
}

export const privacyPath = (l: Locale) => `${localePath(l)}privacy/`;

export function buildPrivacyHead(locale: Locale) {
  const p = privacyText[locale];
  const tags = [`<title>${esc(`${p.title} | ${business.name}`)}</title>`, `<meta name="description" content="${esc(p.description)}" />`];
  if (business.siteUrl) {
    const url = (l: Locale) => `${business.siteUrl}${privacyPath(l)}`;
    tags.push(`<link rel="canonical" href="${url(locale)}" />`);
    for (const l of LOCALES) tags.push(`<link rel="alternate" hreflang="${HREFLANG[l]}" href="${url(l)}" />`);
    tags.push(`<link rel="alternate" hreflang="x-default" href="${url('en')}" />`);
  }
  return tags.join('\n    ');
}

export function buildRobots() {
  return `User-agent: *\nAllow: /\n${business.siteUrl ? `\nSitemap: ${business.siteUrl}/sitemap.xml\n` : ''}`;
}

export function buildSitemap() {
  if (!business.siteUrl) return '';
  const alternates = LOCALES.map((l) => `    <xhtml:link rel="alternate" hreflang="${HREFLANG[l]}" href="${pageUrl(l)}" />`)
    .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${pageUrl('en')}" />`)
    .join('\n');
  const urls = LOCALES.map((l) => `  <url>\n    <loc>${pageUrl(l)}</loc>\n${alternates}\n    <changefreq>monthly</changefreq>\n    <priority>${l === 'en' ? '1.0' : '0.9'}</priority>\n  </url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
}
