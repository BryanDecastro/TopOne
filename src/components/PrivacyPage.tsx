import { business, type Locale } from '../config/business';
import { privacyText } from '../i18n/privacy';
import { localePath, privacyPath } from '../lib/seo';
import { whatsappLink } from '../lib/whatsapp';
import { Logo } from './ui/Logo';

const LANGS: [Locale, string, string][] = [['en', 'English', 'en'], ['pt', 'Português', 'pt-BR'], ['es', 'Español', 'es']];

/** Static page rendered at build time; it ships without JavaScript, so use plain links only. */
export function PrivacyPage({ locale }: { locale: Locale }) {
  const p = privacyText[locale];
  const contact = whatsappLink('') ?? business.social.instagram.url;
  return (
    <div className="container-x max-w-3xl py-8 sm:py-12">
      <header className="flex items-center justify-between gap-4">
        <a href={localePath(locale)} aria-label={p.back}><Logo compact /></a>
        <nav aria-label="Language" className="flex gap-4 text-sm">
          {LANGS.map(([l, name, lang]) => (
            <a key={l} href={privacyPath(l)} lang={lang} aria-current={l === locale ? 'page' : undefined} className={l === locale ? 'font-semibold text-white' : 'text-muted hover:text-white'}>{name}</a>
          ))}
        </nav>
      </header>
      <main className="mt-10">
        <h1 className="display text-4xl sm:text-5xl"><span className="metal-text pr-1">{p.title}</span></h1>
        <p className="mt-3 text-sm text-muted">{p.updated}</p>
        <p className="mt-6 text-silver">{p.intro}</p>
        {p.sections.map((s) => (
          <section key={s.heading} className="mt-8">
            <h2 className="font-display text-2xl font-semibold uppercase tracking-wide">{s.heading}</h2>
            <p className="mt-2 leading-relaxed text-silver">{s.body}</p>
          </section>
        ))}
        <p className="mt-10 border-t border-line pt-6 text-silver">
          {p.contact}{' '}
          <a href={contact} target="_blank" rel="noopener noreferrer" className="text-white underline underline-offset-4">{p.contactLink}</a>
        </p>
        <a href={localePath(locale)} className="btn-outline mt-8">{p.back}</a>
      </main>
    </div>
  );
}
