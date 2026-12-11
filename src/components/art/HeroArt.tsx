import { CarSilhouette } from './CarSilhouette';

/** Cinematic workshop scene built from CSS + SVG (no network cost). Replaced by business.images.hero when set. */
export function HeroArt({ label }: { label: string }) {
  return (
    <div role="img" aria-label={label} className="absolute inset-0 overflow-hidden">
      {/* back wall */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_65%_35%,#2a2b30_0%,#141417_45%,#0b0b0d_80%)]" />
      {/* wall panels */}
      <div className="absolute inset-x-0 top-0 h-[62%] opacity-40 [background-image:repeating-linear-gradient(90deg,transparent_0,transparent_118px,rgba(255,255,255,.05)_118px,rgba(255,255,255,.05)_120px)]" />
      {/* ceiling light bars */}
      <div className="absolute inset-x-0 top-[9%] flex justify-center gap-[6%] pl-[30%]">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-1.5 w-[16%] rounded-full bg-white/90 shadow-[0_0_40px_10px_rgba(255,255,255,.25)]" />
        ))}
      </div>
      {/* red lift pillars */}
      <div className="absolute bottom-[30%] left-[48%] h-[48%] w-3 bg-gradient-to-b from-accent to-[#6b0b0f] opacity-80 shadow-[0_0_30px_rgba(215,25,32,.45)]" />
      <div className="absolute bottom-[30%] right-[6%] h-[48%] w-3 bg-gradient-to-b from-accent to-[#6b0b0f] opacity-80 shadow-[0_0_30px_rgba(215,25,32,.45)]" />
      {/* floor */}
      <div className="absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-b from-[#1b1c20] to-[#0b0b0d]" />
      <div className="absolute inset-x-0 bottom-[34%] h-px bg-white/10" />
      {/* car + reflection */}
      <div className="absolute bottom-[14%] right-[-6%] w-[86%] sm:right-[-2%] sm:w-[70%] lg:right-[2%] lg:w-[58%]">
        <CarSilhouette className="relative w-full drop-shadow-[0_30px_40px_rgba(0,0,0,.6)]" />
        <CarSilhouette lights={false} className="absolute left-0 top-full w-full -scale-y-100 opacity-[.12] [mask-image:linear-gradient(to_bottom,black,transparent_55%)]" />
      </div>
      {/* red rim light */}
      <div className="absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-accent/20 blur-[100px]" />
    </div>
  );
}
