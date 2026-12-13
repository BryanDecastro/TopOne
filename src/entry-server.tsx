/** Build-time renderer: turns the page into static HTML for each language (see scripts/prerender.mjs). */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { I18nProvider } from './i18n';
import type { Locale } from './config/business';

export { buildHeadTags, buildRobots, buildSitemap, HTML_LANG, localePath } from './lib/seo';

export function render(locale: Locale): string {
  return renderToString(
    <StrictMode>
      <I18nProvider initialLocale={locale}>
        <App />
      </I18nProvider>
    </StrictMode>,
  );
}
