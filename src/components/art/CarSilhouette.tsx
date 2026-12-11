import { useId } from 'react';

/** Stylised premium-sedan side profile used as illustration until real photography is configured. */
export function CarSilhouette({ className = '', lights = true }: { className?: string; lights?: boolean }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 800 270" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`body-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5d6168" />
          <stop offset=".28" stopColor="#2c2e33" />
          <stop offset=".62" stopColor="#141417" />
          <stop offset="1" stopColor="#08080a" />
        </linearGradient>
        <linearGradient id={`glass-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3a3f48" />
          <stop offset=".55" stopColor="#0e0f12" />
          <stop offset="1" stopColor="#1d2026" />
        </linearGradient>
        <radialGradient id={`rim-${id}`}>
          <stop offset="0" stopColor="#8b9097" />
          <stop offset=".55" stopColor="#2b2d31" />
          <stop offset="1" stopColor="#0c0c0e" />
        </radialGradient>
        <radialGradient id={`head-${id}`}>
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".35" stopColor="#dfe9ff" stopOpacity=".7" />
          <stop offset="1" stopColor="#dfe9ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`tail-${id}`}>
          <stop offset="0" stopColor="#ff3b42" />
          <stop offset="1" stopColor="#d71920" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* ground shadow */}
      <ellipse cx="402" cy="256" rx="380" ry="12" fill="#000" opacity=".75" />
      {/* body */}
      <path
        d="M30,200 L30,178 C30,164 44,156 70,152 L200,140 C245,104 300,82 370,78 L490,78 C555,80 600,108 645,136 L735,146 C762,150 775,164 775,182 L775,200 C775,206 771,210 765,210 L676,210 A56,56 0 0 0 564,210 L236,210 A56,56 0 0 0 124,210 L40,210 C34,210 30,206 30,200 Z"
        fill={`url(#body-${id})`}
      />
      {/* shoulder highlight */}
      <path d="M72,158 L205,146 C250,112 302,90 370,86 L488,86 C552,88 598,114 642,141 L732,152" fill="none" stroke="#e7eaee" strokeOpacity=".55" strokeWidth="1.6" />
      <path d="M60,184 L760,176" stroke="#ffffff" strokeOpacity=".09" strokeWidth="6" />
      {/* windows */}
      <path d="M228,140 C262,112 305,94 365,92 L418,92 L418,140 Z" fill={`url(#glass-${id})`} stroke="#6b7078" strokeOpacity=".4" />
      <path d="M430,92 L486,92 C536,94 572,114 602,139 L430,140 Z" fill={`url(#glass-${id})`} stroke="#6b7078" strokeOpacity=".4" />
      {/* door lines & handle */}
      <path d="M424,92 L424,206 M300,142 L298,206" stroke="#000" strokeOpacity=".55" strokeWidth="1.4" />
      <rect x="360" y="152" width="26" height="4" rx="2" fill="#9aa0a8" opacity=".6" />
      <rect x="486" y="152" width="26" height="4" rx="2" fill="#9aa0a8" opacity=".6" />
      {/* wheels */}
      {[180, 620].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="210" r="47" fill="#050506" />
          <circle cx={cx} cy="210" r="34" fill={`url(#rim-${id})`} />
          {Array.from({ length: 10 }).map((_, i) => {
            const a = (i * Math.PI * 2) / 10;
            return (
              <line key={i} x1={cx + Math.cos(a) * 9} y1={210 + Math.sin(a) * 9} x2={cx + Math.cos(a) * 31} y2={210 + Math.sin(a) * 31} stroke="#c3c7cd" strokeOpacity=".55" strokeWidth="3" />
            );
          })}
          <circle cx={cx} cy="210" r="8" fill="#1a1a1d" stroke="#d71920" strokeWidth="2" />
          <path d={`M${cx - 22},${190} A30,30 0 0 1 ${cx + 20},${186}`} fill="none" stroke="#d71920" strokeWidth="4" strokeLinecap="round" opacity=".9" />
        </g>
      ))}
      {/* lights */}
      <path d="M742,158 L772,164 L770,172 L738,168 Z" fill="#f4f8ff" />
      <path d="M32,166 L60,162 L60,170 L32,174 Z" fill="#ff2a32" />
      {lights && (
        <>
          <ellipse cx="770" cy="166" rx="60" ry="22" fill={`url(#head-${id})`} />
          <ellipse cx="38" cy="168" rx="30" ry="14" fill={`url(#tail-${id})`} />
        </>
      )}
    </svg>
  );
}
