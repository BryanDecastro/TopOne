import { useEffect, useId, useState, type FormEvent } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { enabledServices, hasWhatsApp, instagramDmUrl } from '../../config/business';
import { pathForLocale, useI18n } from '../../i18n';
import { onQuoteService } from '../../lib/quoteBus';
import { formatQuoteMessage, serviceName, whatsappLink, type QuoteData } from '../../lib/whatsapp';
import { WhatsAppIcon, InstagramIcon } from '../ui/BrandIcons';
import { ExternalLink } from '../ui/ExternalLink';

const empty: QuoteData = { name: '', phone: '', year: '', make: '', model: '', service: '', details: '' };
type Errors = Partial<Record<keyof QuoteData, string>>;
const OTHER = '__other';

export function QuoteForm() {
  const { t, locale } = useI18n();
  const uid = useId();
  const [data, setData] = useState<QuoteData>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'' | 'opened' | 'copied'>('');
  /** Link shown after sending, in case the browser blocked the new window. */
  const [waHref, setWaHref] = useState('');

  useEffect(() => onQuoteService((id) => setData((d) => ({ ...d, service: id }))), []);

  const set = (k: keyof QuoteData) => (e: { target: { value: string } }) => {
    setData((d) => ({ ...d, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
    setStatus('');
  };

  const validate = (): Errors => {
    const er: Errors = {};
    if (data.name.trim().length < 2) er.name = t.form.errName;
    if (data.phone.replace(/\D/g, '').length < 7) er.phone = t.form.errPhone;
    const year = Number(data.year);
    const maxYear = new Date().getFullYear() + 1;
    if (data.year && (!/^\d{4}$/.test(data.year) || year < 1900 || year > maxYear)) er.year = t.form.errYear;
    if (!data.service) er.service = t.form.errService;
    return er;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    const firstBad = Object.keys(er)[0];
    if (firstBad) {
      document.getElementById(`quote-${firstBad}`)?.focus();
      return;
    }
    const svc = data.service === OTHER ? t.form.other : serviceName(data.service, t, locale);
    const message = formatQuoteMessage({ ...data, service: svc }, t);
    const wa = whatsappLink(message);
    if (wa) {
      window.open(wa, '_blank', 'noopener,noreferrer');
      setWaHref(wa);
      setStatus('opened');
    } else {
      try {
        await navigator.clipboard.writeText(message);
      } catch {
        /* clipboard blocked — message still shown below */
      }
      window.open(instagramDmUrl, '_blank', 'noopener,noreferrer');
      setStatus('copied');
    }
  };

  const field = (k: keyof QuoteData, label: string, props: Record<string, unknown> = {}, required = false) => {
    const errId = `${uid}-${k}-err`;
    return (
      <div>
        <label htmlFor={`quote-${k}`} className="label">
          {label}
          {required && <span className="text-accent-soft" aria-hidden="true"> *</span>}
        </label>
        <input
          id={`quote-${k}`}
          name={k}
          value={data[k]}
          onChange={set(k)}
          required={required}
          aria-invalid={errors[k] ? true : undefined}
          aria-describedby={errors[k] ? errId : undefined}
          className="field"
          {...props}
        />
        {errors[k] && (
          <p id={errId} className="mt-1.5 text-sm text-accent-soft">
            {errors[k]}
          </p>
        )}
      </div>
    );
  };

  return (
    <form id="quote" noValidate onSubmit={onSubmit} aria-labelledby="quote-title" className="card scroll-mt-28 p-6 sm:p-8">
      <h3 id="quote-title" className="display text-4xl">
        <span className="metal-text pr-1">{t.form.title}</span>
      </h3>
      <p className="mt-2 text-sm text-silver">{hasWhatsApp ? t.form.intro : t.form.introNoWa}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {field('name', t.form.name, { autoComplete: 'name', maxLength: 80 }, true)}
        {field('phone', t.form.phone, { type: 'tel', autoComplete: 'tel', inputMode: 'tel', maxLength: 25 }, true)}
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {field('year', t.form.year, { inputMode: 'numeric', maxLength: 4, placeholder: '2020' })}
        {field('make', t.form.make, { placeholder: 'BMW', maxLength: 40 })}
        {field('model', t.form.model, { placeholder: 'M3', maxLength: 40 })}
      </div>
      <div className="mt-4">
        <label htmlFor="quote-service" className="label">
          {t.form.service}
          <span className="text-accent-soft" aria-hidden="true"> *</span>
        </label>
        <select
          id="quote-service"
          name="service"
          value={data.service}
          onChange={set('service')}
          required
          aria-invalid={errors.service ? true : undefined}
          aria-describedby={errors.service ? `${uid}-service-err` : undefined}
          className="field cursor-pointer"
        >
          <option value="">{t.form.selectService}</option>
          <optgroup label={t.services.repairTitle}>
            {enabledServices.filter((s) => s.category === 'repair').map((s) => (
              <option key={s.id} value={s.id}>{serviceName(s.id, t, locale)}</option>
            ))}
          </optgroup>
          <optgroup label={t.services.detailingTitle}>
            {enabledServices.filter((s) => s.category === 'detailing').map((s) => (
              <option key={s.id} value={s.id}>{serviceName(s.id, t, locale)}</option>
            ))}
          </optgroup>
          <option value={OTHER}>{t.form.other}</option>
        </select>
        {errors.service && <p id={`${uid}-service-err`} className="mt-1.5 text-sm text-accent-soft">{errors.service}</p>}
      </div>
      <div className="mt-4">
        <label htmlFor="quote-details" className="label">{t.form.details}</label>
        <textarea id="quote-details" name="details" rows={4} maxLength={1000} value={data.details} onChange={set('details')} placeholder={t.form.detailsPh} className="field resize-y" />
      </div>

      <button type="submit" className={`mt-6 w-full ${hasWhatsApp ? 'btn bg-wa text-ink hover:brightness-110' : 'btn-primary'}`}>
        {hasWhatsApp ? <WhatsAppIcon size={20} /> : <InstagramIcon size={20} />}
        {hasWhatsApp ? t.form.submit : t.form.submitNoWa}
        <Send className="h-4 w-4" aria-hidden="true" />
      </button>

      <p role="status" aria-live="polite" className={status ? 'mt-4 flex items-center gap-2 text-sm text-wa' : 'sr-only'}>
        {status && <CheckCircle2 className="h-4 w-4" aria-hidden="true" />}
        {status === 'opened' ? t.form.opened : status === 'copied' ? t.form.copied : ''}
      </p>
      {status === 'opened' && (
        <p className="mt-2 text-sm">
          <ExternalLink href={waHref} className="text-white underline underline-offset-4">{t.form.notOpened}</ExternalLink>
        </p>
      )}
      <p className="mt-4 text-xs text-muted">
        {t.form.privacy}{' '}
        <a href={`${pathForLocale(locale)}privacy/`} className="underline underline-offset-2 hover:text-white">{t.footer.privacy}</a>
      </p>
    </form>
  );
}
