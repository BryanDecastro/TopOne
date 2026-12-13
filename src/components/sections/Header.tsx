import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarCheck, Globe, Menu, X } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { InstagramIcon } from '../ui/BrandIcons';
import { ExternalLink } from '../ui/ExternalLink';
import { business } from '../../config/business';
import { locales, useI18n, dictionaries } from '../../i18n';
import { useScrollSpy } from '../../lib/useScrollSpy';
import type { Locale } from '../../config/business';

const SECTIONS = ['home', 'services', 'detailing', 'about', 'reviews', 'contact'] as const;

function LanguageSelect({ id }: { id: string }) {
  const { locale, setLocale, t } = useI18n();
  return (
    <div className="relative flex items-center">
      <label htmlFor={id} className="sr-only">{t.nav.language}</label>
      <Globe className="pointer-events-none absolute left-2.5 h-4 w-4 text-silver" aria-hidden="true" />
      <select
        id={id}
        value={locale}
        onChange={(e) => setLocale(e.target.value as Locale)}
        className="h-10 cursor-pointer appearance-none rounded-md border border-line bg-ink-2/80 pl-8 pr-3 text-sm font-medium uppercase text-white hover:border-white/40"
      >
        {locales.map((l) => (
          <option key={l} value={l} lang={l} title={dictionaries[l].meta.langName} className="bg-ink">
            {l.toUpperCase()}
          </option>
        ))}
      </select>
    </div>
  );
}

/** Compact one-tap EN | PT | ES switch shown in the mobile header bar. */
function LanguageToggle() {
  const { locale, setLocale, t } = useI18n();
  return (
    <div role="group" aria-label={t.nav.language} className="flex h-11 items-center rounded-md border border-line bg-ink-2/80 p-1">
      {locales.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={locale === l}
          title={dictionaries[l].meta.langName}
          onClick={() => setLocale(l)}
          className={`h-full min-w-8 rounded px-1.5 text-xs sm:min-w-9 sm:px-2 font-semibold uppercase transition-colors ${locale === l ? 'bg-accent text-white' : 'text-silver hover:text-white'}`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useScrollSpy(SECTIONS as unknown as string[]);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mobile menu: lock scroll, close on Escape, move focus into the panel.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    panelRef.current?.querySelector<HTMLElement>('a,select,button')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const links = SECTIONS.map((id) => ({ id, label: t.nav[id] }));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-white/5 bg-ink/85 backdrop-blur-xl' : 'bg-gradient-to-b from-ink/80 to-transparent'
      }`}
    >
      <div className="container-x flex h-[4.75rem] items-center justify-between gap-2 sm:gap-4">
        <a href="#home" className="shrink-0" onClick={() => setOpen(false)}>
          <Logo compact />
        </a>

        <nav aria-label={t.nav.main} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  aria-current={active === l.id ? 'true' : undefined}
                  className={`relative block px-3.5 py-2 text-[0.95rem] font-medium transition-colors hover:text-white ${active === l.id ? 'text-white' : 'text-silver'}`}
                >
                  {l.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3.5 -bottom-0.5 h-[2px] origin-left rounded bg-accent transition-transform duration-300 ${active === l.id ? 'scale-x-100' : 'scale-x-0'}`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <InstagramButton />
          <LanguageSelect id="lang-desktop" />
          <a href="#contact" className="btn-primary min-h-11 px-5">
            <CalendarCheck className="h-[18px] w-[18px]" aria-hidden="true" />
            {t.nav.book}
          </a>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden">
        <InstagramButton />
        <LanguageToggle />
        <button
          ref={toggleRef}
          type="button"
          className="inline-flex h-11 w-10 items-center justify-center rounded-md border border-line text-white sm:w-11"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/5 bg-ink/95 lg:hidden"
          >
            <nav aria-label={t.nav.main} className="container-x flex max-h-[calc(100svh-4.75rem)] flex-col gap-1 overflow-y-auto py-5">
              {links.map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === l.id ? 'true' : undefined}
                  className={`display rounded-md px-3 py-3 text-3xl ${active === l.id ? 'text-accent-soft' : 'text-white'}`}
                >
                  {l.label}
                </a>
              ))}
              <div className="mt-4 border-t border-line pt-5">
                <a href="#contact" onClick={() => setOpen(false)} className="btn-primary w-full">
                  <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                  {t.nav.book}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/** Round Instagram button in the header bar (desktop and mobile). */
function InstagramButton() {
  const ig = business.social.instagram;
  return (
    <ExternalLink
      href={ig.url}
      aria-label={`Instagram @${ig.handle}`}
      title={`@${ig.handle}`}
      className="inline-flex h-11 w-10 shrink-0 items-center justify-center rounded-md border border-line bg-ink-2/80 sm:w-11 text-silver transition-colors hover:border-accent hover:text-white"
    >
      <InstagramIcon size={20} />
    </ExternalLink>
  );
}
