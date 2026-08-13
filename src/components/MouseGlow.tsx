import React, { useEffect, useState } from 'react';

export function MouseGlow() {
  const [pos, setPos] = useState({ x: -400, y: -400 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    setEnabled(true);
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed z-[5] hidden h-[420px] w-[420px] rounded-full md:block"
      style={{
        left: pos.x - 210,
        top: pos.y - 210,
        background: 'radial-gradient(circle, rgba(236,179,126,0.20) 0%, rgba(236,179,126,0) 65%)',
        transition: 'transform 120ms linear'
      }} />);


}