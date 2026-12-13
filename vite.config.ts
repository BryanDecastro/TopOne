import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { buildHeadTags } from './src/lib/seo';

/**
 * Dev server only: fills the <!--SEO--> marker so tags are visible while developing.
 * Production pages (/, /pt/, /es/), robots.txt and sitemap.xml are written by scripts/prerender.mjs.
 */
function devSeoPlugin(): Plugin {
  return {
    name: 'topone-dev-seo',
    apply: 'serve',
    transformIndexHtml: (html) => html.replace('<!--SEO-->', buildHeadTags('en')),
  };
}

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss(), devSeoPlugin()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    rollupOptions: isSsrBuild
      ? {}
      : { output: { manualChunks: { react: ['react', 'react-dom'], motion: ['framer-motion'] } } },
  },
  ssr: { noExternal: ['lucide-react'] },
}));
