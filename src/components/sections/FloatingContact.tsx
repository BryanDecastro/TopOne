import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { hasWhatsApp, instagramDmUrl } from '../../config/business';
import { useI18n } from '../../i18n';
import { whatsappLink } from '../../lib/whatsapp';
import { InstagramIcon, WhatsAppIcon } from '../ui/BrandIcons';
import { ExternalLink } from '../ui/ExternalLink';

/** Floating WhatsApp button; falls back to Instagram DM until a WhatsApp number is configured. */
export function FloatingContact() {
  const { t } = useI18n();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const wa = whatsappLink(t.waMsg.generalGreeting);
  const label = hasWhatsApp ? t.floating.whatsapp : t.floating.instagram;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          className="fixed bottom-5 right-5 z-40 sm:bottom-7 sm:right-7"
        >
          <ExternalLink
            href={hasWhatsApp && wa ? wa : instagramDmUrl}
            aria-label={label}
            title={label}
            className={`flex h-14 w-14 items-center justify-center rounded-full text-white shadow-[0_10px_30px_rgba(0,0,0,.5)] ring-4 ring-ink/60 transition hover:scale-105 sm:h-16 sm:w-16 ${
              hasWhatsApp ? 'bg-wa' : 'bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af]'
            }`}
          >
            {hasWhatsApp ? <WhatsAppIcon size={32} /> : <InstagramIcon size={28} />}
          </ExternalLink>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
