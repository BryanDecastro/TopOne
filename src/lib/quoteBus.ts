/** Tiny event bus so service buttons can pre-select a service in the quote form. */
const EVENT = 'topone:quote-service';

export function requestQuoteFor(serviceId: string) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: serviceId }));
  document.getElementById('quote')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  window.setTimeout(() => document.getElementById('quote-name')?.focus({ preventScroll: true }), 600);
}

export function onQuoteService(cb: (id: string) => void) {
  const handler = (e: Event) => cb((e as CustomEvent<string>).detail);
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
