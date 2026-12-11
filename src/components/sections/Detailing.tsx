import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { ChevronsLeftRight, Info } from 'lucide-react';
import { business } from '../../config/business';
import { useI18n } from '../../i18n';
import { PaintPanelArt } from '../art/PaintPanelArt';
import { Reveal } from '../ui/Reveal';
import { DetailingServices } from './Services';

function BeforeAfterSlider() {
  const { t } = useI18n();
  const [pos, setPos] = useState(50);
  const boxRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const hasPhotos = !!(business.images.before && business.images.after);
  const isDemo = !hasPhotos || business.images.beforeAfterIsDemo;

  const update = useCallback((clientX: number) => {
    const rect = boxRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  }, []);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    update(e.clientX);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => dragging.current && update(e.clientX);
  const onPointerUp = () => (dragging.current = false);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2;
    const next: Record<string, number> = { ArrowLeft: pos - step, ArrowDown: pos - step, ArrowRight: pos + step, ArrowUp: pos + step, Home: 0, End: 100, PageDown: pos - 10, PageUp: pos + 10 };
    if (e.key in next) {
      e.preventDefault();
      setPos(Math.min(100, Math.max(0, next[e.key])));
    }
  };

  const layer = (which: 'before' | 'after') =>
    !hasPhotos ? (
      <PaintPanelArt variant={which} />
    ) : (
      <img src={business.images[which]} alt="" loading="lazy" decoding="async" draggable={false} width={1200} height={720} className="h-full w-full object-cover" />
    );

  return (
    <figure>
      <div
        ref={boxRef}
        className="relative aspect-[16/9] cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-xl border border-line"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div className="absolute inset-0">{layer('after')}</div>
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          {layer('before')}
        </div>

        <span className="pointer-events-none absolute left-2 top-2 rounded bg-ink/80 px-2.5 py-0.5 font-display text-xs sm:text-sm font-semibold uppercase tracking-widest text-white backdrop-blur sm:left-4 sm:top-4">
          {t.beforeAfter.before}
        </span>
        <span className="pointer-events-none absolute right-2 top-2 rounded bg-accent px-2.5 py-0.5 font-display text-xs sm:text-sm font-semibold uppercase tracking-widest text-white sm:right-4 sm:top-4">
          {t.beforeAfter.after}
        </span>
        {isDemo && (
          <span className="pointer-events-none absolute bottom-3 left-3 hidden items-center gap-2 rounded bg-ink/85 px-3 py-1.5 text-xs text-silver backdrop-blur sm:flex">
            <Info className="h-3.5 w-3.5 shrink-0 text-accent-soft" aria-hidden="true" />
            {t.beforeAfter.demo}
          </span>
        )}

        <div className="pointer-events-none absolute inset-y-0 w-[2px] -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,.6)]" style={{ left: `${pos}%` }} />
        <div
          role="slider"
          tabIndex={0}
          aria-label={t.beforeAfter.sliderLabel}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={`${Math.round(pos)}% ${t.beforeAfter.before}`}
          onKeyDown={onKey}
          className="absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-ink/80 text-white shadow-xl backdrop-blur focus-visible:ring-4 focus-visible:ring-accent/60"
          style={{ left: `${pos}%` }}
        >
          <ChevronsLeftRight className="h-6 w-6" aria-hidden="true" />
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-muted">
        {isDemo && <span className="sm:hidden">{t.beforeAfter.demo} · </span>}
        {isDemo ? t.beforeAfter.hint : `${t.beforeAfter.real} · ${t.beforeAfter.hint}`}
      </figcaption>
    </figure>
  );
}

export function Detailing() {
  const { t } = useI18n();
  return (
    <section id="detailing" aria-labelledby="cat-detailing" className="pb-20 sm:pb-28">
      <DetailingServices />
      <div className="container-x mt-20 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-14">
        <Reveal>
          <div className="flex gap-4">
            <span aria-hidden="true" className="mt-1 w-1 shrink-0 -skew-x-12 rounded bg-accent" />
            <div>
              <h3 className="display text-5xl sm:text-6xl">
                <span className="metal-text pr-1">{t.beforeAfter.heading}</span>
              </h3>
              <p className="mt-4 max-w-sm text-lg text-silver">{t.beforeAfter.sub}</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <BeforeAfterSlider />
        </Reveal>
      </div>
    </section>
  );
}
