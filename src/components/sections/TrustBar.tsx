import { Car, Gauge, ShieldCheck, Star } from 'lucide-react';
import { useI18n } from '../../i18n';
import { Reveal } from '../ui/Reveal';

const icons = [ShieldCheck, Car, Gauge, Star];

export function TrustBar() {
  const { t } = useI18n();
  return (
    <section aria-label={t.trust.label} className="relative border-y border-white/5 bg-ink-2/60">
      <ul className="container-x grid grid-cols-1 gap-y-6 py-8 min-[480px]:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-line">
        {t.trust.items.map((item, i) => {
          const Icon = icons[i];
          return (
            <li key={item.title}>
              <Reveal delay={i * 0.06} className="flex items-center gap-4 lg:justify-center lg:px-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line bg-panel">
                  <Icon className="h-6 w-6 text-silver" aria-hidden="true" strokeWidth={1.6} />
                </span>
                <span>
                  <span className="block font-semibold text-white">{item.title}</span>
                  <span className="block text-sm text-muted">{item.text}</span>
                </span>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
