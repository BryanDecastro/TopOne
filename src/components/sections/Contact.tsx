import type { ReactNode } from 'react';
import { Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import {
  business, formattedAddress, hasAddress, hasEmail, hasHours, hasMap, hasPhone, hasWhatsApp, instagramDmUrl,
} from '../../config/business';
import { useI18n } from '../../i18n';
import { formatDays, formatRange } from '../../lib/hours';
import { whatsappLink } from '../../lib/whatsapp';
import { InstagramIcon, WhatsAppIcon } from '../ui/BrandIcons';
import { ExternalLink } from '../ui/ExternalLink';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { QuoteForm } from './QuoteForm';

function InfoRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className="flex gap-4 py-4 first:pt-0 last:pb-0">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-ink-2 text-accent-soft ring-1 ring-line">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">{label}</p>
        <div className="mt-1 break-words text-white">{children}</div>
      </div>
    </li>
  );
}

export function Contact() {
  const { t, locale } = useI18n();
  const wa = whatsappLink(t.waMsg.generalGreeting);
  const ig = business.social.instagram;
  const anyVerified = !!business.maps.link || hasPhone || hasWhatsApp || hasEmail || hasAddress || hasHours;

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-white/5 bg-ink-2/60 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading id="contact-title" title={t.contact.heading} sub={t.contact.sub} />
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
          <Reveal className="flex flex-col gap-6">
            <div className="card p-6 sm:p-8">
              {!anyVerified && (
                <div className="mb-6 border-b border-line pb-6">
                  <h3 className="font-display text-2xl font-semibold uppercase">{t.contact.pendingTitle}</h3>
                  <p className="mt-2 text-sm text-silver">{t.contact.pendingText}</p>
                </div>
              )}
              <ul className="divide-y divide-line">
                {hasPhone && (
                  <InfoRow icon={<Phone className="h-5 w-5" aria-hidden="true" />} label={t.contact.phone}>
                    <a href={`tel:${business.phone.e164}`} className="hover:text-accent-soft">{business.phone.display}</a>
                  </InfoRow>
                )}
                {hasWhatsApp && wa && (
                  <InfoRow icon={<WhatsAppIcon size={20} />} label={t.contact.whatsapp}>
                    <ExternalLink href={wa} className="hover:text-accent-soft">{business.phone.display || `+${business.whatsapp}`}</ExternalLink>
                  </InfoRow>
                )}
                {hasEmail && (
                  <InfoRow icon={<Mail className="h-5 w-5" aria-hidden="true" />} label={t.contact.email}>
                    <a href={`mailto:${business.email}`} className="hover:text-accent-soft">{business.email}</a>
                  </InfoRow>
                )}
                {(hasAddress || business.maps.link) && (
                  <InfoRow icon={<MapPin className="h-5 w-5" aria-hidden="true" />} label={t.contact.address}>
                    {hasAddress && <address className="not-italic">{formattedAddress}</address>}
                    {business.maps.link && (
                      <ExternalLink href={business.maps.link} className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-silver underline underline-offset-4 hover:text-white">
                        <Navigation className="h-4 w-4" aria-hidden="true" />
                        {t.contact.directions}
                      </ExternalLink>
                    )}
                  </InfoRow>
                )}
                {hasHours && (
                  <InfoRow icon={<Clock className="h-5 w-5" aria-hidden="true" />} label={t.contact.hours}>
                    <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-sm">
                      {business.hours.map((h, i) => (
                        <div key={i} className="contents">
                          <dt className="text-silver">{formatDays(h.days, locale)}</dt>
                          <dd>{formatRange(h, locale)}</dd>
                        </div>
                      ))}
                    </dl>
                  </InfoRow>
                )}
                <InfoRow icon={<InstagramIcon size={20} />} label={t.contact.instagram}>
                  <ExternalLink href={instagramDmUrl} className="hover:text-accent-soft">@{ig.handle}</ExternalLink>
                </InfoRow>
              </ul>
            </div>
            {hasMap && (
              <div className="card overflow-hidden">
                <iframe
                  src={business.maps.embedUrl}
                  title={t.contact.mapTitle}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block h-72 w-full border-0 grayscale-[.6] invert-[.9] hue-rotate-180 sm:h-80"
                  allowFullScreen
                />
              </div>
            )}
          </Reveal>
          <Reveal delay={0.1}>
            <QuoteForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
