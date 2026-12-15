import { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, Info, X } from 'lucide-react';
import { business, enabledServices, hasWhatsApp, type Service, type ServiceCategory } from '../../config/business';
import { fmt, useI18n } from '../../i18n';
import { requestQuoteFor } from '../../lib/quoteBus';
import { serviceName, whatsappLink } from '../../lib/whatsapp';
import { WhatsAppIcon } from '../ui/BrandIcons';
import { ExternalLink } from '../ui/ExternalLink';
import { SectionHeading } from '../ui/SectionHeading';
import { ServiceIcon } from '../ui/ServiceIcon';
import { Diagnosis } from './Diagnosis';

/** Services shown before "See all services". */
const INITIAL_COUNT = 6;

function ServicePhoto({ service, className = '' }: { service: Service; className?: string }) {
  if (service.image) {
    return <img src={service.image} alt="" loading="lazy" decoding="async" width={800} height={600} className={`h-full w-full object-cover ${className}`} />;
  }
  return (
    <div className={`flex h-full w-full items-center justify-center bg-ink-2 ${className}`}>
      <ServiceIcon name={service.icon} className="h-10 w-10 text-silver" />
    </div>
  );
}

/** Quote button: WhatsApp with a pre-filled message, or the on-page quote form when WhatsApp is not configured. */
function QuoteButton({ service, onBeforeForm }: { service: Service; onBeforeForm?: () => void }) {
  const { t, locale } = useI18n();
  const name = serviceName(service.id, t, locale);
  const label = fmt(t.services.quoteFor, { service: name });
  const wa = whatsappLink(fmt(t.waMsg.serviceGreeting, { service: name }));
  if (hasWhatsApp && wa) {
    return (
      <ExternalLink href={wa} aria-label={label} className="btn w-full bg-wa text-ink transition-none hover:brightness-110 sm:w-auto">
        <WhatsAppIcon size={20} />
        {t.services.quoteWhatsApp}
      </ExternalLink>
    );
  }
  return (
    <button
      type="button"
      onClick={() => {
        onBeforeForm?.();
        requestQuoteFor(service.id);
      }}
      aria-label={label}
      className="btn-primary w-full transition-none sm:w-auto"
    >
      {t.services.requestQuote}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}

/** Native <dialog>: focus trap, Esc to close and inert background for free. No open/close animation by design. */
function ServiceModal({ service, onClose }: { service: Service | null; onClose: () => void }) {
  const { t, locale } = useI18n();
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (service && !dlg.open) {
      dlg.showModal();
      document.documentElement.style.overflow = 'hidden';
    }
    if (!service && dlg.open) dlg.close();
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [service]);

  const name = service ? serviceName(service.id, t, locale) : '';
  const desc = service ? t.services.items[service.id]?.desc : '';

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-auto w-[calc(100%-2rem)] max-w-lg overflow-hidden rounded-xl border border-line bg-panel p-0 text-white backdrop:bg-black/80"
    >
      {service && (
        <div>
          <div className="relative aspect-[4/3] max-h-[45vh] w-full overflow-hidden bg-ink-2">
            <ServicePhoto service={service} />
            {service.imageIsDemo && (
              <span className="absolute bottom-2 left-2 rounded bg-ink/85 px-2 py-0.5 text-xs text-silver">{t.services.photoNote}</span>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={t.services.close}
              className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-full bg-ink/85 text-white hover:bg-ink focus-visible:ring-4 focus-visible:ring-accent/60"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <div className="p-5 sm:p-6">
            <span aria-hidden="true" className="mb-3 block h-1 w-12 -skew-x-12 bg-accent" />
            <h3 id={titleId} className="display text-3xl sm:text-4xl">
              <span className="metal-text pr-1">{name}</span>
            </h3>
            {desc && <p className="mt-2 text-silver">{desc}</p>}
            <div className="mt-5">
              <QuoteButton service={service} onBeforeForm={onClose} />
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

function ServiceCard({ service, onOpen }: { service: Service; onOpen: () => void }) {
  const { t, locale } = useI18n();
  const name = serviceName(service.id, t, locale);
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={fmt(t.services.viewDetails, { service: name })}
      className="group card relative block aspect-[4/3] w-full md:aspect-[16/10] overflow-hidden text-left hover:border-accent focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/60"
    >
      <ServicePhoto service={service} className="absolute inset-0" />
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 sm:p-4">
        <span className="font-display text-lg font-bold uppercase leading-tight tracking-wide text-white sm:text-2xl">{name}</span>
        <span aria-hidden="true" className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-white sm:flex">
          <ArrowRight className="h-4 w-4" />
        </span>
      </span>
    </button>
  );
}

/** Photo grid: 2 columns on phones, 3 from tablets up; shows the first 6 and a "See all" toggle. */
export function ServiceGrid({ category }: { category: ServiceCategory }) {
  const { t } = useI18n();
  const services = enabledServices.filter((s) => s.category === category);
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState<Service | null>(null);
  const listId = useId();
  if (services.length === 0) return null;
  const hasMore = services.length > INITIAL_COUNT;
  const visible = expanded || !hasMore ? services : services.slice(0, INITIAL_COUNT);

  return (
    <>
      <ul id={listId} className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
        {visible.map((s) => (
          <li key={s.id}>
            <ServiceCard service={s} onOpen={() => setOpen(s)} />
          </li>
        ))}
      </ul>
      {hasMore && (
        <div className="mt-5 flex justify-center">
          <button type="button" onClick={() => setExpanded((v) => !v)} aria-expanded={expanded} aria-controls={listId} className="btn-outline w-full transition-none sm:w-auto">
            {expanded ? t.services.showLess : `${t.services.showAll} (${services.length})`}
            {expanded ? <ChevronUp className="h-4 w-4" aria-hidden="true" /> : <ChevronDown className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      )}
      <ServiceModal service={open} onClose={() => setOpen(null)} />
    </>
  );
}

/** Compact category title: red bar + title + one-line text. */
export function CategoryHeader({ id, title, text }: { id: string; title: string; text: string }) {
  return (
    <div className="mb-5 flex gap-3 sm:mb-6">
      <span aria-hidden="true" className="mt-1 w-1 shrink-0 -skew-x-12 rounded bg-accent" />
      <div>
        <h3 id={id} className="display text-3xl sm:text-4xl">
          <span className="metal-text pr-1">{title}</span>
        </h3>
        <p className="mt-1 text-sm text-silver sm:text-base">{text}</p>
      </div>
    </div>
  );
}

export function Services() {
  const { t } = useI18n();
  return (
    <section id="services" aria-labelledby="services-title" className="py-16 sm:py-24">
      <div className="container-x">
        <SectionHeading id="services-title" title={t.services.heading} sub={t.services.sub} animate={false} />
        {import.meta.env.DEV && !business.servicesConfirmed && (
          <p role="note" className="mx-auto -mt-4 mb-10 flex max-w-xl items-center justify-center gap-2 rounded-md border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-center text-sm text-amber-200">
            <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
            {t.services.unconfirmed} (dev only)
          </p>
        )}
        <div role="group" aria-labelledby="cat-repair">
          <CategoryHeader id="cat-repair" title={t.services.repairTitle} text={t.services.repairText} />
          <ServiceGrid category="repair" />
        </div>
        <Diagnosis />
      </div>
    </section>
  );
}
