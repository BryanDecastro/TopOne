import { business } from '../../config/business';

/** Uses the official logo when configured, otherwise a typographic wordmark. */
export function Logo({ className = '', compact = false }: { className?: string; compact?: boolean }) {
  if (business.logo.src) {
    return (
      <img
        src={business.logo.src}
        alt={business.logo.alt}
        className={`${compact ? 'h-14' : 'h-24 sm:h-28'} w-auto ${className}`}
        width={400}
        height={244}
        decoding="async"
      />
    );
  }
  return (
    <span className={`inline-flex flex-col items-center leading-none select-none ${className}`} aria-label={business.name} role="img">
      <svg viewBox="0 0 200 22" className={compact ? 'h-3 w-28 min-[400px]:w-32' : 'h-3.5 w-36 sm:w-40'} aria-hidden="true">
        <path d="M14 20 C40 4 120 -2 184 14" fill="none" stroke="url(#lg-swoosh)" strokeWidth="2.4" strokeLinecap="round" />
        <defs>
          <linearGradient id="lg-swoosh" x1="0" x2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity=".2" />
            <stop offset=".5" stopColor="#ffffff" />
            <stop offset="1" stopColor="#D71920" />
          </linearGradient>
        </defs>
      </svg>
      <span className={`display -mt-0.5 ${compact ? 'text-[1.5rem] min-[400px]:text-[1.7rem]' : 'text-[1.85rem] sm:text-[2.1rem]'}`}>
        <span className="metal-text pr-1">TOP</span>
        <span className="text-accent">ONE</span>
      </span>
      <span className="mt-0.5 flex items-center gap-1.5 font-display text-[0.6rem] font-semibold tracking-[0.42em] text-silver sm:text-[0.66rem]">
        <span className="h-px w-4 bg-accent" />
        CAR SERVICE
        <span className="h-px w-4 bg-accent" />
      </span>
    </span>
  );
}
