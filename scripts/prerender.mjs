// Writes a fully rendered HTML page per language (/, /pt/, /es/), the privacy pages, robots.txt and sitemap.xml.
// Runs after `vite build` (client) and `vite build --ssr` (server renderer).
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const serverDir = resolve(root, 'dist-server');
const ssr = await import(pathToFileURL(resolve(serverDir, 'entry-server.js')).href);

const template = readFileSync(resolve(dist, 'index.html'), 'utf8');
if (!template.includes('<!--SEO-->') || !template.includes('<div id="root"></div>')) {
  throw new Error('prerender: index.html is missing the <!--SEO--> marker or the empty #root');
}

for (const locale of ['en', 'pt', 'es']) {
  const html = template
    .replace('<html lang="en">', `<html lang="${ssr.HTML_LANG[locale]}">`)
    .replace('<!--SEO-->', ssr.buildHeadTags(locale))
    .replace('<div id="root"></div>', `<div id="root">${ssr.render(locale)}</div>`);
  const out = resolve(dist, `.${ssr.localePath(locale)}`, 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  console.log(`prerendered ${ssr.localePath(locale)} (${(html.length / 1024).toFixed(1)} kB)`);
}

// Privacy pages are plain HTML + CSS: the app's scripts are removed.
const staticTemplate = template
  .replace(/\s*<script type="module"[^>]*><\/script>/g, '')
  .replace(/\s*<link rel="modulepreload"[^>]*>/g, '');
if (/<script/.test(staticTemplate)) throw new Error('prerender: unexpected script left in the privacy page');
for (const locale of ['en', 'pt', 'es']) {
  const html = staticTemplate
    .replace('<html lang="en">', `<html lang="${ssr.HTML_LANG[locale]}">`)
    .replace('<!--SEO-->', ssr.buildPrivacyHead(locale))
    .replace('<div id="root"></div>', `<div id="root">${ssr.renderPrivacy(locale)}</div>`);
  const out = resolve(dist, `.${ssr.privacyPath(locale)}`, 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  console.log(`prerendered ${ssr.privacyPath(locale)}`);
}

writeFileSync(resolve(dist, 'robots.txt'), ssr.buildRobots());
const sitemap = ssr.buildSitemap();
if (sitemap) writeFileSync(resolve(dist, 'sitemap.xml'), sitemap);
// Same security headers for Cloudflare (dist/_headers), generated from vercel.json so the two never differ.
// Vercel adds HSTS by itself; Cloudflare needs it here.
const { headers: rules } = JSON.parse(readFileSync(resolve(root, 'vercel.json'), 'utf8'));
const toPaths = (source) => {
  const group = /^\/\(([\w.|-]+)\)$/.exec(source);
  const paths = group ? group[1].split('|').map((f) => `/${f}`) : [source.replace(/\(\.\*\)$/, '*')];
  if (paths.some((x) => /[()|]/.test(x))) throw new Error(`prerender: cannot convert header rule "${source}" for Cloudflare`);
  return paths;
};
const blocks = rules.flatMap(({ source, headers }) => {
  const list = source === '/(.*)' ? [...headers, { key: 'Strict-Transport-Security', value: 'max-age=63072000' }] : headers;
  return toPaths(source).map((path) => [path, ...list.map((h) => `  ${h.key}: ${h.value}`)].join('\n'));
});
writeFileSync(resolve(dist, '_headers'), `${blocks.join('\n\n')}\n`);

rmSync(serverDir, { recursive: true, force: true });
