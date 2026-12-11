import { useId, useMemo } from 'react';

function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

/**
 * Demonstration illustration of a car hood: "before" = dull, swirled, dusty paint;
 * "after" = deep glossy finish. Always labelled as a demonstration in the UI.
 */
export function PaintPanelArt({ variant }: { variant: 'before' | 'after' }) {
  const id = useId().replace(/:/g, '');
  const before = variant === 'before';
  const specks = useMemo(() => {
    const r = rng(42);
    return Array.from({ length: 220 }, () => ({ x: r() * 1000, y: r() * 600, s: r() * 2.2 + 0.4, o: r() * 0.35 + 0.1 }));
  }, []);
  const swirls = useMemo(() => {
    const r = rng(7);
    return Array.from({ length: 70 }, () => ({ cx: 380 + r() * 420, cy: 120 + r() * 260, rad: 20 + r() * 140, start: r() * 6.28, len: 0.6 + r() * 1.6 }));
  }, []);

  return (
    <svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`paint-${id}`} x1="0" y1="0" x2="1" y2="1">
          {before ? (
            <>
              <stop offset="0" stopColor="#4a4c51" />
              <stop offset=".5" stopColor="#36383c" />
              <stop offset="1" stopColor="#2a2b2f" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor="#15161a" />
              <stop offset=".5" stopColor="#050506" />
              <stop offset="1" stopColor="#0d0e11" />
            </>
          )}
        </linearGradient>
        <linearGradient id={`streak-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity={before ? 0.18 : 0.95} />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <filter id={`blur-${id}`}>
          <feGaussianBlur stdDeviation={before ? 10 : 1.5} />
        </filter>
      </defs>
      <rect width="1000" height="600" fill="#0b0b0d" />
      {/* hood surface */}
      <path d="M-20,90 C250,40 750,40 1020,110 L1020,640 L-20,640 Z" fill={`url(#paint-${id})`} />
      {/* hood crease lines */}
      <path d="M300,60 C330,250 320,420 260,620" fill="none" stroke={before ? '#55585e' : '#2a2c31'} strokeWidth="3" />
      <path d="M700,64 C680,250 690,420 760,620" fill="none" stroke={before ? '#55585e' : '#2a2c31'} strokeWidth="3" />
      {/* light reflections */}
      <g filter={`url(#blur-${id})`}>
        <path d="M60,200 C300,150 650,150 960,215 L960,232 C650,170 300,172 60,222 Z" fill={`url(#streak-${id})`} />
        <path d="M120,330 C380,292 640,292 900,340 L900,348 C640,304 380,304 120,342 Z" fill={`url(#streak-${id})`} opacity=".7" />
      </g>
      {before ? (
        <>
          {/* swirl marks */}
          <g fill="none" stroke="#e8e8e8" strokeOpacity=".18" strokeWidth="1">
            {swirls.map((s, i) => {
              const x1 = s.cx + Math.cos(s.start) * s.rad;
              const y1 = s.cy + Math.sin(s.start) * s.rad;
              const x2 = s.cx + Math.cos(s.start + s.len) * s.rad;
              const y2 = s.cy + Math.sin(s.start + s.len) * s.rad;
              return <path key={i} d={`M${x1},${y1} A${s.rad},${s.rad} 0 0 1 ${x2},${y2}`} />;
            })}
          </g>
          {/* dust & water spots */}
          {specks.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y + 40} r={p.s} fill="#d8d2c4" opacity={p.o} />
          ))}
          <rect width="1000" height="600" fill="#8a8170" opacity=".12" />
        </>
      ) : (
        <>
          <path d="M0,520 C300,470 700,470 1000,530" fill="none" stroke="#d71920" strokeOpacity=".35" strokeWidth="2" />
          <ellipse cx="760" cy="200" rx="90" ry="10" fill="#fff" opacity=".35" />
        </>
      )}
      {/* badge */}
      <circle cx="500" cy="560" r="26" fill={before ? '#5c5f64' : '#1b1c20'} stroke={before ? '#7c7f85' : '#c9cdd2'} strokeWidth="3" />
    </svg>
  );
}
