import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { hasWhatsApp } from '../../config/business';
import { useI18n } from '../../i18n';
import type { Dictionary } from '../../i18n/en';
import { requestQuoteFor } from '../../lib/quoteBus';
import { whatsappLink } from '../../lib/whatsapp';
import { WhatsAppIcon } from '../ui/BrandIcons';
import { ExternalLink } from '../ui/ExternalLink';

type ProblemKey = keyof Dictionary['diagnosis']['options'];
const PROBLEMS: ProblemKey[] = ['noise', 'vibration', 'warning', 'ac', 'brakes', 'service', 'other'];
/** Quote-form service to pre-select when WhatsApp is not configured. */
const FORM_SERVICE: Record<ProblemKey, string> = {
  noise: 'diagnostics',
  vibration: 'suspension',
  warning: 'diagnostics',
  ac: 'ac',
  brakes: 'brakes',
  service: 'oil',
  other: 'general',
};

/** "What's going on with your car?" — pick one or more symptoms, get a WhatsApp button with a matching message. */
export function Diagnosis() {
  const { t } = useI18n();
  const [selected, setSelected] = useState<ProblemKey[]>([]);
  const d = t.diagnosis;
  const toggle = (key: ProblemKey) =>
    setSelected((cur) => (cur.includes(key) ? cur.filter((k) => k !== key) : PROBLEMS.filter((k) => k === key || cur.includes(k))));

  // One symptom → its own message. Several → a short list, plus a "details" prompt when "Another problem" is ticked.
  const message =
    selected.length === 0
      ? ''
      : selected.length === 1
        ? d.options[selected[0]].msg
        : [
            d.multiIntro,
            ...selected.filter((k) => k !== 'other').map((k) => `• ${d.options[k].label}`),
            selected.includes('other') ? `• ${d.otherNote}` : '',
            '',
            d.multiOutro,
          ]
            .filter((line, i, arr) => line !== '' || (i > 0 && arr[i - 1] !== ''))
            .join('\n');
  const first = selected[0];
  const wa = message ? whatsappLink(message) : null;

  return (
    <div role="group" aria-labelledby="diagnosis-title" className="card mt-12 p-5 sm:mt-16 sm:p-8">
      <div className="flex gap-3">
        <span aria-hidden="true" className="mt-1 w-1 shrink-0 -skew-x-12 rounded bg-accent" />
        <div>
          <h3 id="diagnosis-title" className="display text-3xl sm:text-4xl">
            <span className="metal-text pr-1">{d.heading}</span>
          </h3>
          <p className="mt-1 text-sm text-silver sm:text-base">{d.sub}</p>
        </div>
      </div>

      <fieldset className="mt-5">
        <legend className="sr-only">{d.heading}</legend>
        <p className="mb-3 text-sm text-muted">{d.multiHint}</p>
        <div className="grid grid-cols-1 gap-2.5 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {PROBLEMS.map((key) => {
            const isOn = selected.includes(key);
            return (
              <label
                key={key}
                className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-[0.95rem] font-medium has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-accent/60 ${
                  isOn ? 'border-accent bg-accent/15 text-white' : 'border-line bg-ink-2 text-silver hover:border-white/40 hover:text-white'
                }`}
              >
                <input type="checkbox" name="diagnosis" value={key} checked={isOn} onChange={() => toggle(key)} className="sr-only" />
                <span
                  aria-hidden="true"
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 ${isOn ? 'border-accent bg-accent' : 'border-muted'}`}
                >
                  {isOn && <Check className="h-3 w-3 text-white" strokeWidth={3} />}
                </span>
                {d.options[key].label}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-5" aria-live="polite">
        {first && hasWhatsApp && wa ? (
          <ExternalLink href={wa} className="btn w-full bg-wa text-ink transition-none hover:brightness-110 sm:w-auto">
            <WhatsAppIcon size={20} />
            {selected.length > 1 ? `${d.send} (${selected.length})` : d.send}
          </ExternalLink>
        ) : first ? (
          <button type="button" onClick={() => requestQuoteFor(FORM_SERVICE[first])} className="btn-primary w-full transition-none sm:w-auto">
            {t.services.requestQuote}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <span className="btn w-full cursor-not-allowed border border-line text-muted transition-none sm:w-auto" aria-disabled="true">
            <WhatsAppIcon size={20} />
            {d.pick}
          </span>
        )}
      </div>
    </div>
  );
}
