/**
 * Builds SEO tags + AutoRepair JSON-LD from the business config.
 * Runs at BUILD time (imported by vite.config.ts) so crawlers see static tags.
 * Only configured (verified) fields are emitted.
 */
import { business, enabledServices, hasAddress, hasHours, hasPhone } from '../config/business';
import en from '../i18n/en';
import { SCHEMA_DAYS } from './hours';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const abs = (path: string) => (!path ? '' : /^https?:\/\//.test(path) ? path : business.siteUrl ? `${business.siteUrl}${path.startsWith('/') ? '' : '/'}${path}` : '');

export const seoTitle = `${business.name} | Auto Repair, Maintenance & Detailing`;
export const seoDescription = `${business.name}: ${en.hero.subtitle} Diagnostics, brakes, maintenance, interior & exterior detailing, polishing and paint protection. Request a quote online.`;

export function buildJsonLd() {
  const a = business.address;
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    name: business.name,
    description: en.hero.subtitle,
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

export function buildHeadTags() {
  const og = abs(business.images.og);
  const tags = [
    `<title>${esc(seoTitle)}</title>`,
    `<meta name="description" content="${esc(seoDescription)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(business.name)}" />`,
    `<meta property="og:title" content="${esc(seoTitle)}" />`,
    `<meta property="og:description" content="${esc(seoDescription)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:locale:alternate" content="pt_BR" />`,
    `<meta property="og:locale:alternate" content="es_ES" />`,
    `<meta name="twitter:card" content="${og ? 'summary_large_image' : 'summary'}" />`,
    `<meta name="twitter:title" content="${esc(seoTitle)}" />`,
    `<meta name="twitter:description" content="${esc(seoDescription)}" />`,
  ];
  if (business.siteUrl) {
    tags.push(`<link rel="canonical" href="${business.siteUrl}/" />`, `<meta property="og:url" content="${business.siteUrl}/" />`);
  }
  if (og) tags.push(`<meta property="og:image" content="${og}" />`, `<meta property="og:image:width" content="1200" />`, `<meta property="og:image:height" content="630" />`, `<meta name="twitter:image" content="${og}" />`);
  tags.push(`<script type="application/ld+json">${JSON.stringify(buildJsonLd()).replace(/</g, '\u003c')}</script>`);
  return tags.join('\n    ');
}
