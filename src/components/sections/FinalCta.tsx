import { CalendarCheck } from 'lucide-react';
import { business, hasWhatsApp, instagramDmUrl } from '../../config/business';
import { useI18n } from '../../i18n';
import { whatsappLink } from '../../lib/whatsapp';
import { InstagramIcon, WhatsAppIcon } from '../ui/BrandIcons';
import { ExternalLink } from '../ui/ExternalLink';
import { Reveal } from '../ui/Reveal';

export function FinalCta() {
  const { t } = useI18n();
  const wa = whatsappLink(t.waMsg.greeting);
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden border-y border-accent/30 bg-[radial-gradient(ellipse_at_75%_50%,#2a0507_0%,#0b0b0d_70%)]">
      {business.images.cta ? (
        // Phones/tablets: the photo is a full-width strip above the text (nothing on top of it).
        // Desktop: natural proportions anchored right, left edge fading into the background.
        <div className="relative aspect-[16/9] w-full [mask-image:linear-gradient(to_bottom,black_65%,transparent)] lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:aspect-auto lg:w-auto lg:[mask-image:linear-gradient(to_right,transparent,black_35%)]">
          <img
            src={business.images.cta}
            alt=""
            loading="lazy"
            decoding="async"
            width={1344}
            height={576}
            className="h-full w-full object-cover object-[80%_center] lg:w-auto lg:max-w-none"
          />
        </div>
      ) : (
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#5c070b] via-[#8f0f15] to-[#3a0507]" />
      )}
      <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-[#0b0b0d] via-[#0b0b0d]/70 to-transparent lg:block" />
      <Reveal className="container-x flex flex-col items-start gap-8 pb-16 pt-2 sm:pb-20 lg:py-20 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 id="cta-title" className="display text-4xl sm:text-5xl">{t.cta.title}</h2>
          <p className="mt-3 text-lg text-white/85">{t.cta.text}</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a href="#quote" className="btn bg-white text-ink hover:bg-silver">
            <CalendarCheck className="h-5 w-5" aria-hidden="true" />
            {t.cta.book}
          </a>
          {hasWhatsApp && wa ? (
            <ExternalLink href={wa} className="btn-outline">
              <WhatsAppIcon size={20} />
              {t.cta.whatsapp}
            </ExternalLink>
          ) : (
            <ExternalLink href={instagramDmUrl} className="btn-outline">
              <InstagramIcon size={20} />
              {t.cta.instagram}
            </ExternalLink>
          )}
        </div>
      </Reveal>
    </section>
  );
}
