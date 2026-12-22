'use client';

import { useEffect, useState } from 'react';

interface TypewriterBannerProps {
  readonly strings: readonly string[];
  readonly className?: string;
}

export function TypewriterBanner({ strings, className = '' }: TypewriterBannerProps) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = strings[phraseIdx] ?? '';
    if (!current) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCharIdx(current.length);
      return;
    }

    let timeoutMs = deleting ? 26 : 48;
    if (!deleting && charIdx === current.length) {
      timeoutMs = 2400;
    } else if (deleting && charIdx === 0) {
      timeoutMs = 320;
    }

    const timer = window.setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setCharIdx((c) => c + 1);
      } else if (!deleting && charIdx === current.length) {
        setDeleting(true);
      } else if (deleting && charIdx > 0) {
        setCharIdx((c) => c - 1);
      } else {
        setDeleting(false);
        setPhraseIdx((idx) => (idx + 1) % strings.length);
      }
    }, timeoutMs);

    return () => window.clearTimeout(timer);
  }, [charIdx, deleting, phraseIdx, strings]);

  const current = strings[phraseIdx] ?? '';
  const visibleText = current.slice(0, charIdx);

  return (
    <span className={`inline-flex items-center ${className}`}>
      <span>{visibleText}</span>
      <span
        aria-hidden="true"
        className="animate-cursor ml-1 inline-block h-[1.05em] w-[2px] bg-coral"
      />
    </span>
  );
}
