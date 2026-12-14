import type { ReactNode } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { business, enabledServices, hasWhatsApp, type ServiceCategory } from '../../config/business';
import { fmt, useI18n } from '../../i18n';
import { requestQuoteFor } from '../../lib/quoteBus';
import { serviceName, whatsappLink } from '../../lib/whatsapp';
import { DetailingArt, RepairArt } from '../art/ServiceArt';
import { WhatsAppIcon } from '../ui/BrandIcons';
import { ExternalLink } from '../ui/ExternalLink';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { ServiceIcon } from '../ui/ServiceIcon';

function ServiceTile({ id, icon, index }: { id: string; icon: (typeof enabledServices)[number]['icon']; index: number }) {
  const { t, locale } = useI18n();
  const name = serviceName(id, t, locale);
  const desc = t.services.items[id]?.desc;

  return (
    <Reveal delay={(index % 3) * 0.06} className="group card flex h-full flex-col p-5 transition-colors hover:border-accent/50">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-ink-2 ring-1 ring-line transition group-hover:ring-accent/50">
        <ServiceIcon name={icon} className="h-6 w-6 text-silver group-hover:text-white" />
      </div>
      <h4 className="font-display text-2xl font-semibold uppercase tracking-wide text-white">{name}</h4>
      {desc && <p className="mt-1.5 text-sm leading-relaxed text-muted">{desc}</p>}
    </Reveal>
  );
}

function CategoryCta({ category, title, reverse }: { category: ServiceCategory; title: string; reverse?: boolean }) {
  const { t } = useI18n();
  const wa = whatsappLink(fmt(t.waMsg.serviceGreeting, { service: title }));
  const label = fmt(t.services.quoteFor, { service: title });
  const cls = `mt-6 self-start ${reverse ? 'sm:self-end' : ''}`;
  if (hasWhatsApp && wa) {
    return (
      <ExternalLink href={wa} aria-label={label} className={`btn bg-wa text-ink hover:brightness-110 ${cls}`}>
        <WhatsAppIcon size={20} />
        {t.services.quoteWhatsApp}
      </ExternalLink>
    );
  }
  const first = enabledServices.find((s) => s.category === category);
  return (
    <button type="button" onClick={() => first && requestQuoteFor(first.id)} aria-label={label} className={`btn-primary ${cls}`}>
      {t.services.requestQuote}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}

function CategoryBlock({ category, title, text, image, imagePosition = 'object-center', art, reverse }: { category: ServiceCategory; title: string; text: string; image: string; imagePosition?: string; art: ReactNode; reverse?: boolean }) {
  const services = enabledServices.filter((s) => s.category === category);
  const headingId = `cat-${category}`;
  if (services.length === 0) return null;
  return (
    <div role="group" aria-labelledby={headingId}>
      {/* Phones: photo on top, uncovered, text below. sm+: text overlaid on the photo. */}
      <Reveal className={`card relative mb-6 flex flex-col overflow-hidden sm:min-h-[300px] sm:flex-row sm:items-end ${reverse ? 'sm:justify-end sm:text-right' : ''}`}>
        <div className="relative aspect-[16/10] w-full sm:absolute sm:inset-0 sm:aspect-auto">
          {image ? (
            <img src={image} alt="" loading="lazy" decoding="async" width={1200} height={600} className={`absolute inset-0 h-full w-full object-cover ${imagePosition}`} />
          ) : (
            art
          )}
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-panel to-transparent sm:inset-0 sm:h-auto sm:from-ink sm:via-ink/50" />
        </div>
        <div className="relative flex max-w-lg flex-col px-6 pb-7 pt-2 sm:p-10">
          <span aria-hidden="true" className={`mb-3 block h-1 w-14 -skew-x-12 bg-accent ${reverse ? 'sm:ml-auto' : ''}`} />
          <h3 id={headingId} className="display text-4xl sm:text-5xl">
            <span className="metal-text pr-1">{title}</span>
          </h3>
          <p className="mt-3 text-silver">{text}</p>
          <CategoryCta category={category} title={title} reverse={reverse} />
        </div>
      </Reveal>
      <ul className="grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <li key={s.id}>
            <ServiceTile id={s.id} icon={s.icon} index={i} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Services() {
  const { t } = useI18n();
  return (
    <section id="services" aria-labelledby="services-title" className="py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading id="services-title" title={t.services.heading} sub={t.services.sub} />
        {import.meta.env.DEV && !business.servicesConfirmed && (
          <p role="note" className="mx-auto -mt-4 mb-10 flex max-w-xl items-center justify-center gap-2 rounded-md border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-center text-sm text-amber-200">
            <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
            {t.services.unconfirmed} (dev only)
          </p>
        )}
        <CategoryBlock category="repair" title={t.services.repairTitle} text={t.services.repairText} image={business.images.repair} imagePosition="object-[center_30%]" art={<RepairArt />} />
      </div>
    </section>
  );
}

export function DetailingServices() {
  const { t } = useI18n();
  return (
    <div className="container-x">
      <CategoryBlock category="detailing" title={t.services.detailingTitle} text={t.services.detailingText} image={business.images.detailing} art={<DetailingArt />} reverse />
    </div>
  );
}
