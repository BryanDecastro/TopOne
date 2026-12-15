import { business, enabledServices, formattedAddress, hasAddress, hasEmail, hasPhone, hasWhatsApp } from '../../config/business';
import { pathForLocale, useI18n } from '../../i18n';
import { serviceName, whatsappLink } from '../../lib/whatsapp';
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon, YouTubeIcon } from '../ui/BrandIcons';
import { ExternalLink } from '../ui/ExternalLink';
import { Logo } from '../ui/Logo';

export function Footer() {
  const { t, locale } = useI18n();
  const s = business.social;
  const wa = whatsappLink(t.waMsg.generalGreeting);
  const socials = [
    { href: s.instagram.url, label: `Instagram @${s.instagram.handle}`, Icon: InstagramIcon },
    { href: s.facebook, label: 'Facebook', Icon: FacebookIcon },
    { href: s.tiktok, label: 'TikTok', Icon: TikTokIcon },
    { href: s.youtube, label: 'YouTube', Icon: YouTubeIcon },
  ].filter((x) => x.href);
  const nav = (['home', 'services', 'detailing', 'about', 'reviews', 'contact'] as const).map((id) => ({ id, label: t.nav[id] }));
  const heading = 'mb-4 font-display text-lg font-semibold uppercase tracking-[0.14em] text-white';

  return (
    <footer className="border-t border-white/5 bg-ink pb-28 pt-16 sm:pb-12">
      <div className="container-x grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm text-muted">{t.footer.tagline}</p>
          <ul className="mt-6 flex gap-3">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <ExternalLink href={href} aria-label={label} className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-silver transition hover:border-accent hover:text-white">
                  <Icon size={20} />
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label={t.footer.navigate}>
          <h2 className={heading}>{t.footer.navigate}</h2>
          <ul className="space-y-2.5 text-sm">
            {nav.map((l) => (
              <li key={l.id}><a href={`#${l.id}`} className="text-muted hover:text-white">{l.label}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className={heading}>{t.footer.services}</h2>
          <ul className="space-y-2.5 text-sm">
            {enabledServices.slice(0, 7).map((sv) => (
              <li key={sv.id}><a href={sv.category === 'repair' ? '#services' : '#detailing'} className="text-muted hover:text-white">{serviceName(sv.id, t, locale)}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={heading}>{t.footer.contact}</h2>
          <ul className="space-y-2.5 text-sm text-muted">
            {hasPhone && <li><a href={`tel:${business.phone.e164}`} className="hover:text-white">{business.phone.display}</a></li>}
            {hasWhatsApp && wa && (
              <li>
                <ExternalLink href={wa} className="inline-flex items-center gap-2 hover:text-white">
                  <WhatsAppIcon size={16} /> {business.phone.display || `+${business.whatsapp}`}
                </ExternalLink>
              </li>
            )}
            {hasEmail && <li><a href={`mailto:${business.email}`} className="hover:text-white">{business.email}</a></li>}
            {hasAddress && <li><address className="not-italic">{formattedAddress}</address></li>}
            {!hasAddress && business.maps.link && (
              <li>
                <ExternalLink href={business.maps.link} className="hover:text-white">{t.contact.directions}</ExternalLink>
              </li>
            )}
            <li>
              <ExternalLink href={s.instagram.url} className="inline-flex items-center gap-2 hover:text-white">
                <InstagramIcon size={16} /> @{s.instagram.handle}
              </ExternalLink>
            </li>
          </ul>
        </div>
      </div>
      <div className="container-x mt-12 border-t border-line pt-6 text-xs text-muted">
        © {new Date().getFullYear()} {business.name}. {t.footer.rights}{' '}
        <a href={`${pathForLocale(locale)}privacy/`} className="underline underline-offset-2 hover:text-white">{t.footer.privacy}</a>
      </div>
    </footer>
  );
}
