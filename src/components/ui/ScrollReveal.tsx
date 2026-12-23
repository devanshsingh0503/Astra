'use client';

import { useEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
  readonly children: React.ReactNode;
  readonly className?: string;
  readonly delayMs?: number;
}

export function ScrollReveal({
  children,
  className = '',
  delayMs = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const revealIfInOrAboveView = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 60) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfInOrAboveView()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting || revealIfInOrAboveView()) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px 60px 0px' },
    );

    observer.observe(node);

    const onScroll = () => {
      if (revealIfInOrAboveView()) {
        observer.disconnect();
        window.removeEventListener('scroll', onScroll);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-500 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}
