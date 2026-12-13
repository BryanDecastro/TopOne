import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/barlow-condensed/latin-600.css';
import '@fontsource/barlow-condensed/latin-700-italic.css';
import '@fontsource/barlow-condensed/latin-800-italic.css';
import './index.css';
import App from './App';
import { I18nProvider, preferredLocaleRedirect } from './i18n';

// A visitor who chose Portuguese or Spanish before goes straight to that language's page.
const redirect = preferredLocaleRedirect();
if (redirect) {
  window.location.replace(redirect);
} else {
  const root = document.getElementById('root')!;
  const app = (
    <StrictMode>
      <I18nProvider>
        <App />
      </I18nProvider>
    </StrictMode>
  );
  // Production pages arrive pre-rendered (scripts/prerender.mjs); dev starts empty.
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
