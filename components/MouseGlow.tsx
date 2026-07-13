'use client';
import { useEffect, useRef } from 'react';

export default function MouseGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!glowRef.current) return;
      glowRef.current.style.left = `${e.clientX}px`;
      glowRef.current.style.top = `${e.clientY}px`;
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <div
      ref={glowRef}
      className="pointer-events-none fixed z-0"
      style={{
        width: '600px',
        height: '600px',
        transform: 'translate(-50%, -50%)',
        background:
          'radial-gradient(circle, rgba(0,229,255,0.04) 0%, rgba(0,229,255,0.01) 40%, transparent 70%)',
        borderRadius: '50%',
        transition: 'left 0.1s ease, top 0.1s ease',
      }}
    />
  );
}
