/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  TOP ONE Car Service — business configuration
 * ─────────────────────────────────────────────────────────────────────────────
 *  This is the ONLY file you need to edit to update company information.
 *
 *  RULES
 *  • Never put unverified information here. Every field left empty ('' / [] /
 *    null) is automatically hidden on the website, in the SEO tags and in the
 *    structured data (JSON-LD).
 *  • The only verified fact at launch is the Instagram profile. Fill the rest
 *    once the owner confirms it.
 *
 *  This file must stay plain data (no React imports): it is also read by
 *  vite.config.ts at build time to generate SEO tags, robots.txt and sitemap.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type Locale = 'en' | 'pt' | 'es';
export type DayKey = 'Mo' | 'Tu' | 'We' | 'Th' | 'Fr' | 'Sa' | 'Su';
export type ServiceCategory = 'repair' | 'detailing';

/** Icon names map to Lucide icons in src/components/ui/ServiceIcon.tsx */
export type ServiceIconName =
  | 'diagnostics'
  | 'brakes'
  | 'oil'
  | 'suspension'
  | 'electrical'
  | 'repair'
  | 'exterior'
  | 'interior'
  | 'deepclean'
  | 'polish'
  | 'protection'
  | 'restore'
  | 'ac'
  | 'tires'
  | 'injection';

export interface Service {
  /** Unique id. Names/descriptions live in src/i18n/*.ts under services.items[id]. */
  id: string;
  category: ServiceCategory;
  icon: ServiceIconName;
  /** Set to false to hide a service without deleting it. */
  enabled: boolean;
  /** Photo for the services grid (path under /public, ~800×600 WebP). Empty → icon tile. */
  image?: string;
  /** true while the photo is an AI/stock illustration, not the shop's own work (shows an "illustrative photo" note). */
  imageIsDemo?: boolean;
  /** Optional override for custom services not present in the translation files. */
  label?: Partial<Record<Locale, string>>;
}

export interface Review {
  /** Real customer name exactly as published on the source (e.g. "Maria S."). */
  author: string;
  /** Real review text. Do not edit the customer's words. */
  text: string;
  /** 1–5. Leave undefined if the source has no rating. */
  rating?: 1 | 2 | 3 | 4 | 5;
  /** Where the review was published, e.g. "Google" or "Instagram". */
  source?: string;
  /** Public link to the original review. */
  url?: string;
  /** ISO date, e.g. "2026-11-20". */
  date?: string;
}

export interface OpeningHours {
  days: DayKey[];
  /** 24h "HH:MM" */
  opens: string;
  closes: string;
}

export interface GalleryImage {
  /** Path under /public, e.g. "/images/instagram/post-1.webp" */
  src: string;
  alt: string;
  /** Link to the specific post. Defaults to the Instagram profile. */
  href?: string;
}

export interface BusinessConfig {
  name: string;
  shortName: string;
  /** Public URL of the site, no trailing slash, e.g. "https://toponecarservice.com". Needed for canonical, OG and sitemap. */
  siteUrl: string;
  /** Official logo file under /public (SVG/PNG/WebP). Empty → the built-in wordmark is used. */
  logo: { src: string; alt: string };
  /** showCall: false → the number appears only as WhatsApp (no "Call" link, no telephone in Google data). */
  phone: { display: string; /** E.164, e.g. "+15551234567" */ e164: string; showCall: boolean };
  /** WhatsApp number with country code, digits only, e.g. "15551234567". Empty → all WhatsApp buttons are hidden. */
  whatsapp: string;
  email: string;
  address: {
    street: string;
    city: string;
    region: string;
    postalCode: string;
    /** ISO country code, e.g. "US", "BR". */
    country: string;
  };
  geo: { lat: number; lng: number } | null;
  maps: {
    /** Google Maps "Embed a map" iframe src (Share → Embed a map → copy the src URL). */
    embedUrl: string;
    /** Google Maps share link for "Get directions". */
    link: string;
  };
  hours: OpeningHours[];
  social: {
    instagram: { handle: string; url: string };
    facebook: string;
    tiktok: string;
    youtube: string;
    /** Link where customers can leave a Google review. */
    googleReviews: string;
  };
  /** Flip to true once the owner has confirmed the service list below. */
  servicesConfirmed: boolean;
  services: Service[];
  /** Only real, published reviews. Empty → an honest "reviews coming soon" state is shown. */
  reviews: Review[];
  images: {
    /** Hero background photo (also the video poster). Empty → built-in cinematic illustration. */
    hero: string;
    /** Optional looping hero video (MP4, muted). Shown only to users without reduced-motion. */
    heroVideo: string;
    /** Optional WebM version of the hero video (smaller, preferred by most browsers). */
    heroVideoWebm: string;
    repair: string;
    detailing: string;
    /** Real before/after photos of the same car. Empty → demonstration illustrations (clearly labelled). */
    before: string;
    after: string;
    /** true while before/after are AI/demonstration images (keeps the "demonstration" label visible). Set false for real photos of the same car. */
    beforeAfterIsDemo: boolean;
    /** Background of the final call-to-action banner. Empty → red gradient. */
    cta: string;
    /** Social share image, 1200×630 JPG/PNG (the og:image size tags assume this). Empty → no og:image tag. */
    og: string;
  };
  about: {
    /** Real photo of the shop or team (path under /public). Empty → text-only layout. */
    photo: string;
    /** The owner's own story per language (founding year, experience…). Empty → general intro text. */
    story: Partial<Record<Locale, string>>;
  };
  /** Up to 6 images downloaded from the owner's own Instagram posts. Missing slots show branded tiles. */
  instagramGallery: GalleryImage[];
}

export const business: BusinessConfig = {
  name: 'TOP ONE Car Service',
  shortName: 'TOP ONE',
  // Own domain registered 2026-12-14 (Hostinger DNS → Vercel). topone.vercel.app redirects here.
  siteUrl: 'https://toponecarservice.com',

  // Official logo sent by the owner (2026-12-13); white background removed. Original: assets-src/logo-original.webp
  logo: { src: '/media/logo.webp', alt: 'TOP ONE Car Service logo' },

  // ── Contact — phone/location provided by the owner (2026-12-11) ─────────────
  // Owner asked for WhatsApp only, no phone-call links (2026-12-13).
  phone: { display: '+1 (754) 305-5386', e164: '+17543055386', showCall: false },
  // Confirmed by the owner: this number is on WhatsApp (2026-12-13).
  whatsapp: '17543055386',
  email: '',
  address: { street: '4100 N Powerline Rd', city: 'Deerfield Beach', region: 'FL', postalCode: '33073', country: 'US' },
  // Street/city/ZIP from the shop's official flyer on Instagram (2026-12-13); pin from the owner's Google Maps share.
  geo: { lat: 26.279193, lng: -80.147416 },
  maps: {
    embedUrl: 'https://maps.google.com/maps?q=26.279193,-80.147416&z=17&output=embed',
    link: 'https://maps.app.goo.gl/nrkdRKr62x27CEgb8',
  },
  hours: [
    // Monday–Saturday per the official flyer; 9 AM – 6 PM provided by the owner (2026-12-13). Closed Sunday.
    { days: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'], opens: '09:00', closes: '18:00' },
  ],

  // ── Social — Instagram is the verified official profile ─────────────────────
  social: {
    instagram: {
      handle: 'topone_carservice',
      url: 'https://www.instagram.com/topone_carservice/',
    },
    facebook: '',
    tiktok: '',
    youtube: '',
    googleReviews: '',
  },

  // ── Services — owner confirmed he does all car maintenance and has a detailing team (2026-12-13)
  servicesConfirmed: true,
  // Photos: real stills from the owner's Instagram where available; the rest are AI-generated (Higgsfield,
  // 2026-12-14) and flagged imageIsDemo until the owner sends real photos.
  services: [
    { id: 'diagnostics', category: 'repair', icon: 'diagnostics', enabled: true, image: '/images/instagram/mechanic-engine.webp' },
    { id: 'brakes', category: 'repair', icon: 'brakes', enabled: true, image: '/images/instagram/brakes.webp' },
    { id: 'oil', category: 'repair', icon: 'oil', enabled: true, image: '/images/instagram/mechanic-oil.webp' },
    { id: 'suspension', category: 'repair', icon: 'suspension', enabled: true, image: '/images/services/suspension.webp', imageIsDemo: true },
    { id: 'electrical', category: 'repair', icon: 'electrical', enabled: true, image: '/images/instagram/alternator.webp' },
    { id: 'ac', category: 'repair', icon: 'ac', enabled: true, image: '/images/services/ac.webp', imageIsDemo: true }, // on the official flyer
    { id: 'tires', category: 'repair', icon: 'tires', enabled: true, image: '/images/services/tires.webp', imageIsDemo: true }, // on the official flyer (tires, balancing)
    { id: 'injection', category: 'repair', icon: 'injection', enabled: true, image: '/images/services/injection.webp', imageIsDemo: true }, // on the official flyer (injeção eletrônica)
    { id: 'general', category: 'repair', icon: 'repair', enabled: true, image: '/images/instagram/engine-lift.webp' },
    { id: 'exterior', category: 'detailing', icon: 'exterior', enabled: true, image: '/images/services/exterior.webp', imageIsDemo: true },
    { id: 'interior', category: 'detailing', icon: 'interior', enabled: true, image: '/images/services/interior.webp', imageIsDemo: true },
    { id: 'deepclean', category: 'detailing', icon: 'deepclean', enabled: true, image: '/images/services/deepclean.webp', imageIsDemo: true },
    { id: 'polish', category: 'detailing', icon: 'polish', enabled: true, image: '/images/services/polish.webp', imageIsDemo: true },
    { id: 'protection', category: 'detailing', icon: 'protection', enabled: true, image: '/images/services/protection.webp', imageIsDemo: true },
    { id: 'restoration', category: 'detailing', icon: 'restore', enabled: true, image: '/images/services/restoration.webp', imageIsDemo: true },
  ],

  // ── Reviews — NEVER invent. Paste real published reviews only. ──────────────
  reviews: [
    // {
    //   author: 'First L.',
    //   text: 'Exact words from the published review.',
    //   rating: 5,
    //   source: 'Google',
    //   url: 'https://g.page/…',
    //   date: '2026-11-20',
    // },
  ],

  images: {
    // AI-generated (Higgsfield) cinematic illustration — not a photo of the real shop.
    hero: '/media/hero.webp',
    heroVideo: '/media/hero.mp4',
    heroVideoWebm: '/media/hero.webm',
    // AI-generated (Higgsfield) illustrations — replace with real shop photos when available.
    repair: '/media/repair-v3.webp',
    detailing: '/media/detailing.webp',
    before: '/media/before.webp',
    after: '/media/after.webp',
    beforeAfterIsDemo: true,
    cta: '/media/cta.webp',
    og: '/media/og.jpg',
  },

  // ── About — waiting for the owner's real story and a shop/team photo ──────────
  about: { photo: '', story: {} },

  // Stills from the owner's own Instagram videos (@topone_carservice, 2026-12-13).
  instagramGallery: [
    { src: '/images/instagram/mechanic-engine.webp', alt: 'TOP ONE mechanic working under the hood of a Volkswagen' },
    { src: '/images/instagram/mechanic-oil.webp', alt: 'TOP ONE mechanic doing an oil change' },
    { src: '/images/instagram/brakes.webp', alt: 'New drilled brake rotor installed' },
    { src: '/images/instagram/alternator.webp', alt: 'New alternator next to the old one being replaced' },
    { src: '/images/instagram/radiator.webp', alt: 'New radiator next to the old one' },
    { src: '/images/instagram/engine-lift.webp', alt: 'Engine repair in progress at the shop' },
  ],
};

// ── Derived helpers (no need to edit) ─────────────────────────────────────────

export const enabledServices = business.services.filter((s) => s.enabled);

export const whatsappNumber = business.whatsapp.replace(/\D/g, '');
export const hasWhatsApp = whatsappNumber.length >= 8;
export const hasPhone = business.phone.showCall && business.phone.e164.trim() !== '' && business.phone.display.trim() !== '';
export const hasEmail = business.email.trim() !== '';

export const formattedAddress = (() => {
  const a = business.address;
  const cityLine = [a.city, [a.region, a.postalCode].filter(Boolean).join(' ')].filter(Boolean).join(', ');
  return [a.street, cityLine].filter(Boolean).join(', ');
})();
export const hasAddress = formattedAddress !== '';
export const hasHours = business.hours.length > 0;
export const hasMap = business.maps.embedUrl.trim() !== '';

export const instagramDmUrl = business.social.instagram.handle
  ? `https://ig.me/m/${business.social.instagram.handle}`
  : business.social.instagram.url;
