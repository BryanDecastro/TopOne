import { Cog, Wrench, Sparkles } from 'lucide-react';
import { CarSilhouette } from './CarSilhouette';

/** Card backgrounds used until real photos are configured in business.images. */
export function RepairArt() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_at_70%_30%,#2b2c31,#121215_60%,#0b0b0d)]">
      <Cog className="absolute -right-10 -top-12 h-64 w-64 text-white/[.07]" strokeWidth={1} />
      <Cog className="absolute right-40 top-20 h-28 w-28 text-accent/25" strokeWidth={1.2} />
      <Wrench className="absolute right-10 top-10 h-40 w-40 -rotate-12 text-silver/25" strokeWidth={1} />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink via-ink/70 to-transparent" />
    </div>
  );
}

export function DetailingArt() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_at_60%_30%,#2b2c31,#121215_60%,#0b0b0d)]">
      <CarSilhouette className="absolute -right-10 top-4 w-[110%] opacity-80" />
      <Sparkles className="absolute right-16 top-6 h-14 w-14 text-white/70" strokeWidth={1.2} />
      <Sparkles className="absolute right-1/2 top-16 h-8 w-8 text-white/40" strokeWidth={1.2} />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink via-ink/70 to-transparent" />
    </div>
  );
}
