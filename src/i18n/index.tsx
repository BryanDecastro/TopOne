import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Locale } from '../config/business';
import en, { type Dictionary } from './en';
import pt from './pt';
import es from './es';

export const dictionaries: Record<Locale, Dictionary> = { en, pt, es };
export const locales: Locale[] = ['en', 'pt', 'es'];
const htmlLang: Record<Locale, string> = { en: 'en', pt: 'pt-BR', es: 'es' };
const STORAGE_KEY = 'topone.locale';

interface I18nValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: Dictionary;
}

const I18nContext = createContext<I18nValue | null>(null);

function initialLocale(): Locale {
  // English is the default. A previously chosen language is remembered,
  // and ?lang=pt / ?lang=es can be used for shareable links.
  if (typeof window === 'undefined') return 'en';
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (fromUrl && (locales as string[]).includes(fromUrl)) return fromUrl as Locale;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && (locales as string[]).includes(stored)) return stored as Locale;
  } catch {
    /* storage unavailable */
  }
  return 'en';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = htmlLang[locale];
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
