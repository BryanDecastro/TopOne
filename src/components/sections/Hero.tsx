import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Wrench } from 'lucide-react';
import { business, hasWhatsApp, instagramDmUrl } from '../../config/business';
import { useI18n } from '../../i18n';
import { whatsappLink } from '../../lib/whatsapp';
import { HeroArt } from '../art/HeroArt';
import { InstagramIcon, WhatsAppIcon } from '../ui/BrandIcons';
import { ExternalLink } from '../ui/ExternalLink';

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Muted looping background video layered over the poster image.
 * Skipped for prefers-reduced-motion and Save-Data users; fades in only once playable.
 */
function HeroVideo() {
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const update = () => setEnabled(!mq.matches && !saveData);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  if (!enabled) return null;
  return (
    <video
      className={`absolute inset-0 h-full w-full object-cover object-[70%_center] transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster={business.images.hero}
      aria-hidden="true"
      tabIndex={-1}
      onCanPlay={() => setReady(true)}
    >
      {business.images.heroVideoWebm && <source src={business.images.heroVideoWebm} type="video/webm" />}
      {business.images.heroVideo && <source src={business.images.heroVideo} type="video/mp4" />}
    </video>
  );
}

export function Hero() {
  const { t } = useI18n();
  const wa = whatsappLink(t.waMsg.generalGreeting);

  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate flex min-h-[92svh] items-end overflow-hidden pb-16 pt-28 sm:items-center sm:pb-24">
      <div className="absolute inset-0 -z-10">
        {business.images.hero ? (
          <>
            <img src={business.images.hero} alt="" width={1600} height={896} className="h-full w-full object-cover object-[70%_center]" {...{ fetchpriority: 'high' }} decoding="async" />
            {(business.images.heroVideo || business.images.heroVideoWebm) && <HeroVideo />}
          </>
        ) : (
          <HeroArt label={t.hero.artLabel} />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/10 sm:via-ink/60" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="container-x">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-silver backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            {t.hero.kicker}
          </motion.p>
          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="display text-[3.4rem] sm:text-7xl lg:text-[5.75rem]"
          >
            <span className="metal-text block pr-2">{t.hero.title1}</span>
            <span className="block pr-2 text-accent drop-shadow-[0_6px_30px_rgba(215,25,32,.35)]">{t.hero.title2}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease }}
            className="mt-6 max-w-lg text-lg leading-relaxed text-silver sm:text-xl"
          >
            {t.hero.subtitle}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38, ease }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <a href="#quote" className="btn-primary">
              <Wrench className="h-5 w-5" aria-hidden="true" />
              {t.hero.quote}
            </a>
            {hasWhatsApp && wa ? (
              <ExternalLink href={wa} className="btn-outline">
                <WhatsAppIcon size={20} />
                {t.hero.whatsapp}
              </ExternalLink>
            ) : (
              <ExternalLink href={instagramDmUrl} className="btn-outline">
                <InstagramIcon size={20} />
                {t.hero.instagram}
              </ExternalLink>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
