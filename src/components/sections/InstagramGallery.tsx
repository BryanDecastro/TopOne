import { Activity, Droplets, ShieldCheck, Sparkles, Wrench } from 'lucide-react';
import { business } from '../../config/business';
import { fmt, useI18n } from '../../i18n';
import { CarSilhouette } from '../art/CarSilhouette';
import { InstagramIcon } from '../ui/BrandIcons';
import { ExternalLink } from '../ui/ExternalLink';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

/** Branded placeholder tiles shown until real Instagram images are added to business.instagramGallery. */
const placeholders = [
  () => <CarSilhouette className="absolute bottom-[18%] left-[-12%] w-[125%]" />,
  () => <Sparkles className="h-16 w-16 text-white/80" strokeWidth={1.2} />,
  () => <Wrench className="h-16 w-16 -rotate-12 text-silver" strokeWidth={1.2} />,
  () => <Droplets className="h-16 w-16 text-silver" strokeWidth={1.2} />,
  () => <ShieldCheck className="h-16 w-16 text-accent" strokeWidth={1.2} />,
  () => <Activity className="h-16 w-16 text-silver" strokeWidth={1.2} />,
];

export function InstagramGallery() {
  const { t } = useI18n();
  const ig = business.social.instagram;
  const tiles = Array.from({ length: 6 }, (_, i) => business.instagramGallery[i]);

  return (
    <section aria-labelledby="gallery-title" className="py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading id="gallery-title" title={t.gallery.heading} sub={t.gallery.sub} />
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {tiles.map((img, i) => {
            const Placeholder = placeholders[i];
            return (
              <li key={i}>
                <Reveal delay={(i % 3) * 0.06}>
                  <ExternalLink
                    href={img?.href || ig.url}
                    className="group relative block aspect-square overflow-hidden rounded-xl border border-line bg-[radial-gradient(circle_at_30%_20%,#2a2b30,#121215_70%)]"
                  >
                    {img ? (
                      <img src={img.src} alt={img.alt} loading="lazy" decoding="async" width={600} height={600} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                    ) : (
                      <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                        <Placeholder />
                        <span className="absolute bottom-3 left-3 font-display text-sm font-semibold tracking-wider text-silver/80">@{ig.handle}</span>
                      </span>
                    )}
                    <span className="absolute inset-0 flex items-center justify-center bg-ink/60 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                      <InstagramIcon size={34} className="text-white" />
                    </span>
                    <span className="sr-only">{img ? '' : `${t.gallery.tileLabel} — @${ig.handle}`}</span>
                  </ExternalLink>
                </Reveal>
              </li>
            );
          })}
        </ul>
        <div className="mt-10 flex justify-center">
          <ExternalLink href={ig.url} className="btn-outline">
            <InstagramIcon size={20} />
            {fmt(t.gallery.follow, { handle: ig.handle })}
          </ExternalLink>
        </div>
      </div>
    </section>
  );
}
