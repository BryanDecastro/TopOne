import { HeartHandshake, MessageCircle, MessagesSquare, Wrench } from 'lucide-react';
import { business, hasWhatsApp, instagramDmUrl } from '../../config/business';
import { useI18n } from '../../i18n';
import { whatsappLink } from '../../lib/whatsapp';
import { InstagramIcon, WhatsAppIcon } from '../ui/BrandIcons';
import { ExternalLink } from '../ui/ExternalLink';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const icons = [Wrench, MessagesSquare, HeartHandshake, MessageCircle];

export function About() {
  const { t, locale } = useI18n();
  const a = t.about;
  const story = business.about.story[locale]?.trim();
  const photo = business.about.photo;
  const wa = whatsappLink(t.waMsg.generalGreeting);

  return (
    <section id="about" aria-labelledby="about-title" className="relative border-t border-white/5 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading id="about-title" title={a.heading} />
        <div className={`grid gap-10 lg:gap-14 ${photo ? 'lg:grid-cols-2 lg:items-center' : 'lg:grid-cols-[1.1fr_1fr]'}`}>
          {photo && (
            <Reveal className="card overflow-hidden">
              <img src={photo} alt={a.photoAlt} loading="lazy" decoding="async" className="aspect-[4/3] h-full w-full object-cover" />
            </Reveal>
          )}
          <Reveal className="flex flex-col justify-center">
            <h3 className="display text-3xl sm:text-4xl">{a.title}</h3>
            <span aria-hidden="true" className="mt-5 h-[3px] w-16 rounded bg-accent" />
            {story ? (
              story.split(/\n{2,}/).map((p, i) => <p key={i} className="mt-5 text-base leading-relaxed text-silver sm:text-lg">{p}</p>)
            ) : (
              <>
                <p className="mt-5 text-base leading-relaxed text-silver sm:text-lg">{a.p1}</p>
                <p className="mt-4 text-base leading-relaxed text-silver sm:text-lg">{a.p2}</p>
              </>
            )}
            <div className="mt-8">
              {hasWhatsApp && wa ? (
                <ExternalLink href={wa} className="btn-primary">
                  <WhatsAppIcon size={20} />
                  {a.cta}
                </ExternalLink>
              ) : (
                <ExternalLink href={instagramDmUrl} className="btn-outline">
                  <InstagramIcon size={20} />
                  {a.cta}
                </ExternalLink>
              )}
            </div>
          </Reveal>
          <ul className={`grid gap-4 sm:grid-cols-2 ${photo ? 'lg:col-span-2 lg:grid-cols-4' : ''}`}>
            {a.values.map((v, i) => {
              const Icon = icons[i % icons.length];
              return (
                <li key={v.title}>
                  <Reveal delay={i * 0.06} className="card h-full p-6">
                    <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-ink-2 text-accent-soft ring-1 ring-line">
                      <Icon className="h-6 w-6" aria-hidden="true" strokeWidth={1.7} />
                    </span>
                    <h4 className="mt-4 font-display text-xl font-semibold uppercase tracking-wide text-white">{v.title}</h4>
                    <p className="mt-1.5 text-sm text-muted">{v.text}</p>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
