# TOP ONE Car Service — Landing Page

Premium dark automotive landing page for **TOP ONE Car Service**
(Instagram: [@topone_carservice](https://www.instagram.com/topone_carservice/)).

Stack: React 18 · TypeScript · Vite 6 · Tailwind CSS 4 · Framer Motion · Lucide React. No backend.

## Quick start

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build → dist/
npm run preview   # serve dist/ on http://localhost:4173
```

Requires Node.js 18.18+ (20 LTS recommended).

## Edit company information — `src/config/business.ts`

Everything about the business lives in **one file**: logo, phone, WhatsApp, email, address,
map, hours, social links, services, reviews, images and the Instagram gallery.

**Golden rule: never invent data.** Any empty field is hidden automatically everywhere
(page, footer, SEO tags, JSON-LD). At launch only the Instagram profile is verified, so:

| Field empty | What the site does |
|---|---|
| `whatsapp` | WhatsApp buttons hidden; CTAs and floating button fall back to Instagram DM; quote form copies the message and opens Instagram |
| `phone`, `email`, `address`, `hours` | Rows hidden; a "contact details coming soon" note appears if all are empty |
| `maps.embedUrl` | Map hidden |
| `reviews` | Honest "Reviews coming soon" state — no fake reviews, names or ratings |
| `images.*` | Built-in SVG illustrations (before/after is labelled **demonstration**) |
| `instagramGallery` | Branded tiles linking to the official profile |
| `siteUrl` | No canonical / og:url / sitemap (robots.txt still generated) |
| `images.og` | No og:image tag |

### Go-live checklist

- [ ] `whatsapp` → digits with country code, e.g. `15551234567`
- [ ] `phone.display` + `phone.e164`
- [ ] `address`, `geo`, `maps.embedUrl` (Google Maps → Share → Embed a map → copy the `src`), `maps.link`
- [ ] `hours`
- [ ] **Confirm services with the owner**, disable those not offered (`enabled: false`), then set `servicesConfirmed: true` (this also adds them to the JSON-LD)
- [ ] Official logo → `public/images/logo.svg`, set `logo.src`
- [ ] Photos → `public/images/…` (WebP, ~1600px wide hero, ~1200px others), set `images.*`
- [ ] Real before/after pair of the **same car** → `images.before` / `images.after`
- [ ] 6 images from the owner's own Instagram posts → `instagramGallery`
- [ ] Real published reviews only → `reviews` (author as published, exact text, link to source)
- [ ] `siteUrl` (no trailing slash) and a 1200×630 `images.og`

## Hero animation (Higgsfield)

The hero uses an AI-generated cinematic scene (Higgsfield: GPT Image 2.6 still → Minimax Hailuo video).
It is an illustration, **not a photo of the real shop** — replace it with real footage when available.

- `public/media/hero.webp` / `hero.jpg` — poster (preloaded, shown instantly and to reduced-motion users)
- `public/media/hero.mp4` / `hero.webm` — muted loop, faded in once playable; skipped with *prefers-reduced-motion* or Save-Data
- `assets-src/hero-source.png` — original full-resolution still (not deployed)

To swap in your own video: drop the files in `public/media/` and update `images.hero`, `images.heroVideo`,
`images.heroVideoWebm` in the config. Keep the video under ~2 MB (e.g. `ffmpeg -i in.mp4 -an -vf scale=1600:-2 -c:v libx264 -crf 26 -preset slow -movflags +faststart hero.mp4`).

## Translations — `src/i18n/`

`en.ts` (default), `pt.ts`, `es.ts`. TypeScript enforces that every language has every key.
Each language has its own page for search engines: `/` (English), `/pt/` and `/es/`. Switching language updates the address; the choice is remembered (localStorage) and `?lang=pt` / `?lang=es` links still work (they redirect to the language page).
Service names live under `services.items[id]`; a custom service can instead use `label` in the config.

## Project structure

```
index.html                     # <!--SEO--> placeholder filled at build time (per language)
vite.config.ts                 # build config (fills SEO tags in dev only)
scripts/prerender.mjs          # writes /, /pt/, /es/ as full HTML + robots.txt + sitemap.xml
src/entry-server.tsx           # server renderer used by the prerender step
public/favicon.svg
src/
  config/business.ts           # ← all business data
  i18n/{en,pt,es}.ts, index.tsx
  lib/                         # whatsapp message builder, seo, hours, scroll spy, quote bus
  components/
    art/                       # SVG illustrations (car, workshop, paint panel)
    ui/                        # Logo, icons, SectionHeading, Reveal, ExternalLink
    sections/                  # Header, Hero, TrustBar, Services, Detailing (before/after),
                               # Reviews, InstagramGallery, Contact, QuoteForm, FinalCta,
                               # Footer, FloatingContact
```

## Features

- Sticky header with scroll-spy, language selector, mobile hamburger (Esc closes, focus managed, scroll lock)
- Service-specific WhatsApp quote buttons (or pre-select the service in the form when WhatsApp isn't set)
- Before/after slider: mouse, touch (vertical scroll still works) and keyboard (arrows, Shift+arrows, Home/End)
- Reviews carousel with scroll-snap, only from real config data
- Quote form → validated → formatted WhatsApp message (`wa.me`), nothing stored
- Accessibility: skip link, landmarks, labelled controls, visible focus, `aria-live` status, reduced-motion support (Framer `MotionConfig` + CSS)
- Performance: self-hosted fonts, no external images by default, lazy images and map iframe, split vendor chunks
- SEO: pre-rendered HTML per language with its own title, description, canonical and hreflang links; OG/Twitter tags; AutoRepair JSON-LD containing only configured data; sitemap with language alternates. Fill `address.city` and the title gains "in {city}"

## Deploy

### Vercel
1. Push the project to GitHub.
2. vercel.com → **Add New → Project** → import the repo.
3. Framework preset **Vite** (build `npm run build`, output `dist`). Deploy.
4. Add your domain under **Settings → Domains**, then set `siteUrl` in the config and redeploy.

### Cloudflare Pages (chosen for the handover, in the client's own account)
1. Cloudflare → **Workers & Pages → Create → Pages → Connect to Git** → select the repo.
2. Build command `npm run build`, output directory `dist`.
3. Test on the `*.pages.dev` address, then add the domain under **Custom domains**.
4. Security headers need no setup: the build writes `dist/_headers` from `vercel.json`. Edit headers only in `vercel.json`.

### Hostinger (shared hosting / hPanel)
> Hostinger ignores both `vercel.json` and `_headers`: recreate the security headers in `.htaccess` before going live.

1. Run `npm run build` locally.
2. hPanel → **Websites → File Manager** → open `public_html` (delete the default `default.php` if present).
3. Upload the **contents** of `dist/` (not the folder itself) — `index.html` must sit directly in `public_html`.
4. Enable SSL in hPanel (**Security → SSL**) and force HTTPS.
5. Single-page site with hash links only, so no rewrite rules are needed.

Hostinger also supports Git deployment (hPanel → **Advanced → Git**) — point it at a branch that contains the built `dist/` files, or build locally and upload.

## Lighthouse

Target 90+ in all categories. After adding photos, compress them to WebP and keep the hero under ~250 KB.
