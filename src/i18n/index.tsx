import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Locale } from '../config/business';
import en, { type Dictionary } from './en';
import pt from './pt';
import { seoDescription, seoTitle } from '../lib/seoText';
import es from './es';

export const dictionaries: Record<Locale, Dictionary> = { en, pt, es };
export const locales: Locale[] = ['en', 'pt', 'es'];
export const htmlLang: Record<Locale, string> = { en: 'en', pt: 'pt-BR', es: 'es' };
export const STORAGE_KEY = 'topone.locale';

/** Each language has its own URL so search engines can index it: / (en), /pt/, /es/. */
export const pathForLocale = (l: Locale) => (l === 'en' ? '/' : `/${l}/`);
const isLocale = (v: string | null | undefined): v is Locale => !!v && (locales as string[]).includes(v);

export function localeFromPath(pathname: string): Locale {
  const seg = pathname.split('/').filter(Boolean)[0];
  return isLocale(seg) ? seg : 'en';
}

/**
 * On the English root, a remembered choice (or ?lang=pt / ?lang=es) points to that
 * language's own URL. Returns the URL to go to, or null to stay.
 */
export function preferredLocaleRedirect(): string | null {
  const { pathname, search, hash } = window.location;
  if (localeFromPath(pathname) !== 'en') return null;
  const params = new URLSearchParams(search);
  let wanted = params.get('lang');
  if (!isLocale(wanted)) {
    try {
      wanted = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      wanted = null;
    }
  }
  if (!isLocale(wanted) || wanted === 'en') return null;
  params.delete('lang');
  const qs = params.toString();
  return `${pathForLocale(wanted)}${qs ? `?${qs}` : ''}${hash}`;
}

interface I18nValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: Dictionary;
}

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children, initialLocale }: { children: ReactNode; initialLocale?: Locale }) {
  const [locale, setLocaleState] = useState<Locale>(
    () => initialLocale ?? (typeof window === 'undefined' ? 'en' : localeFromPath(window.location.pathname)),
  );

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* ignore */
    }
    // Keep the address bar on the chosen language's URL (no reload).
    const { search, hash } = window.location;
    window.history.replaceState(null, '', `${pathForLocale(l)}${search}${hash}`);
  }, []);

  useEffect(() => {
    document.documentElement.lang = htmlLang[locale];
    document.title = seoTitle(locale);
    document.querySelector('meta[name="description"]')?.setAttribute('content', seoDescription(locale));
  }, [locale]);

  const value = useMemo(() => ({ locale, setLocale, t: dictionaries[locale] }), [locale, setLocale]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}

/** Replace {placeholders} in a translation string. */
export function fmt(template: string, vars: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`));
}
