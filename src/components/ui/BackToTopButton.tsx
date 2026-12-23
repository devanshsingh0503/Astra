'use client';

import { ArrowUp } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { MagneticAction } from '@/components/ui/MagneticAction';

const RING_RADIUS = 20;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const progressCircleRef = useRef<SVGCircleElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const syncScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      setVisible((prev) => {
        const next = y > 420;
        return prev === next ? prev : next;
      });

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const ratio = Math.max(0, Math.min(1, y / maxScroll));

      if (progressCircleRef.current) {
        const offset = RING_CIRCUMFERENCE * (1 - ratio);
        progressCircleRef.current.style.strokeDashoffset = `${offset.toFixed(2)}`;
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(syncScroll);
    };

    syncScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      className={`fixed bottom-4 right-4 z-40 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:bottom-5 sm:right-5 ${
        visible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <MagneticAction
        href="#top"
        strength={0.22}
        aria-label="Back to top"
        title="Back to top"
        tabIndex={visible ? 0 : -1}
        className="group relative flex h-11 w-11 items-center justify-center rounded-full border border-cerulean/20 bg-paper/92 text-cerulean shadow-[0_12px_30px_-10px_rgba(23,63,98,0.28)] backdrop-blur-md transition-colors duration-300 hover:border-coral/70 hover:bg-cerulean hover:text-paper"
      >
        <svg
          viewBox="0 0 48 48"
          className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
          aria-hidden="true"
        >
          <circle
            cx="24"
            cy="24"
            r={RING_RADIUS}
            fill="none"
            stroke="rgba(34, 97, 146, 0.14)"
            strokeWidth="2"
          />
          <circle
            ref={progressCircleRef}
            cx="24"
            cy="24"
            r={RING_RADIUS}
            fill="none"
            stroke="#EF8557"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={RING_CIRCUMFERENCE}
            strokeDashoffset={RING_CIRCUMFERENCE}
          />
        </svg>
        <ArrowUp
          className="relative h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"
          strokeWidth={2.2}
        />
      </MagneticAction>
    </div>
  );
}
