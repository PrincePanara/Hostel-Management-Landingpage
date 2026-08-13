import React from 'react';

export function Logo({ size = 34, inverted = false }: {size?: number;inverted?: boolean;}) {
  return (
    <span className="flex items-center gap-2.5">
      <span
        className="relative grid place-items-center rounded-[11px] bg-primary text-canvas shadow-glow"
        style={{ width: size, height: size }}
        aria-hidden="true">
        
        <svg viewBox="0 0 24 24" width={size * 0.56} height={size * 0.56} fill="none">
          <path d="M4 20V9.2L12 3l8 6.2V20" stroke="#FCFBF7" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 20v-5.4h6V20" stroke="#ECB37E" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className={`font-display text-[22px] leading-none tracking-tight ${inverted ? 'text-canvas' : 'text-ink'}`}>
        Iceland Hostel
      </span>
    </span>);

}