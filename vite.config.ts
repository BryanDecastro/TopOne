import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { business } from './src/config/business';
import { buildHeadTags } from './src/lib/seo';

/** Injects SEO/OG/JSON-LD from the business config and emits robots.txt + sitemap.xml. */
function seoPlugin(): Plugin {
  return {
    name: 'topone-seo',
    transformIndexHtml: (html) =>
      html.replace(
        '<!--SEO-->',
        buildHeadTags() +
          (business.images.hero ? `
    <link rel="preload" as="image" href="${business.images.hero}" fetchpriority="high" />` : ''),
      ),
    generateBundle() {
      const site = business.siteUrl;
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ''}`,
      });
      if (site) {
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site}/</loc><changefreq>monthly</changefreq><priority>1.0</priority></url>\n</urlset>\n`,
        });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoPlugin()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        manualChunks: { react: ['react', 'react-dom'], motion: ['framer-motion'] },
      },
    },
  },
});
