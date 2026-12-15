/** Build-time renderer: turns the page into static HTML for each language (see scripts/prerender.mjs). */
import { StrictMode } from 'react';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import App from './App';
import { PrivacyPage } from './components/PrivacyPage';
import { I18nProvider } from './i18n';
import type { Locale } from './config/business';

export { buildHeadTags, buildPrivacyHead, buildRobots, buildSitemap, HTML_LANG, localePath, privacyPath } from './lib/seo';

export const renderPrivacy = (locale: Locale): string => renderToStaticMarkup(<PrivacyPage locale={locale} />);

export function render(locale: Locale): string {
  return renderToString(
    <StrictMode>
      <I18nProvider initialLocale={locale}>
        <App />
      </I18nProvider>
    </StrictMode>,
  );
}
