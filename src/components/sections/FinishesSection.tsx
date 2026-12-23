'use client';

import {
  Droplets,
  Flame,
  Layers,
  ShieldCheck,
  Sun,
  Wind,
} from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { FABRIC_FINISHES } from '@/data/manufacturer';

function getFinishIcon(id: string) {
  switch (id) {
    case 'fin-dwr':
      return Droplets;
    case 'fin-wicking':
      return Wind;
    case 'fin-antimicrobial':
      return ShieldCheck;
    case 'fin-uv':
      return Sun;
    case 'fin-fr':
      return Flame;
    default:
      return Layers;
  }
}

export function FinishesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isHandoff, setIsHandoff] = useState(false);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  const activeFinish = FABRIC_FINISHES[activeIdx] ?? FABRIC_FINISHES[0]!;
  const ActiveIcon = getFinishIcon(activeFinish.id);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => setInView(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const triggerHandoff = (nextIdx: number) => {
    if (nextIdx === activeIdx) return;
    setIsHandoff(true);
    window.setTimeout(() => {
      setActiveIdx(nextIdx);
      setIsHandoff(false);
    }, 220);
  };

  useEffect(() => {
    if (!inView || paused) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setTimeout(() => {
      triggerHandoff((activeIdx + 1) % FABRIC_FINISHES.length);
    }, 4400);

    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIdx, inView, paused]);

  return (
    <section
      id="finishes"
      ref={sectionRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="atelier-weave bg-sand py-12 text-ink sm:py-16"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
          {/* Left selector list */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:col-span-5 lg:grid-cols-1">
            {FABRIC_FINISHES.map((fin, idx) => {
              const Icon = getFinishIcon(fin.id);
              const selected = idx === activeIdx;
              return (
                <button
                  key={fin.id}
                  type="button"
                  onClick={() => triggerHandoff(idx)}
                  className={`relative flex items-center gap-3 overflow-hidden rounded-2xl border p-3.5 text-left transition-all duration-300 sm:p-4 ${
                    selected
                      ? 'atelier-card border-cerulean bg-paper'
                      : 'hairline-light bg-bone/90 hover:border-cerulean/50 hover:bg-paper'
                  }`}
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                      selected
                        ? 'border-cerulean bg-cerulean text-white'
                        : 'hairline-light bg-paper text-cerulean'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <div className="line-clamp-2 text-xs font-semibold text-ink sm:line-clamp-1 sm:text-sm">
                    {fin.name}
                  </div>

                  {selected && inView && !paused && !isHandoff && (
                    <span
                      key={`progress-${activeIdx}`}
                      aria-hidden="true"
                      className="animate-handoff-bar absolute inset-x-0 bottom-0 h-0.5 bg-coral"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right detail card */}
          <div className="atelier-card flex min-h-[340px] flex-col justify-between overflow-hidden rounded-3xl border border-cerulean/18 bg-paper p-6 sm:p-8 lg:col-span-7 lg:p-10">
            {isHandoff ? (
              <div aria-busy="true" className="flex h-full flex-col justify-between">
                <div>
                  <div className="skeleton-shimmer h-6 w-28 rounded-full" />
                  <div className="skeleton-shimmer mt-6 h-10 w-3/4 rounded-lg" />
                  <div className="skeleton-shimmer mt-4 h-4 w-full rounded-md" />
                </div>
                <div className="mt-8 grid grid-cols-3 gap-4 border-t hairline-light pt-5">
                  <div className="skeleton-shimmer h-4 w-24 rounded-md" />
                  <div className="skeleton-shimmer h-4 w-20 rounded-md" />
                  <div className="skeleton-shimmer h-4 w-24 rounded-md" />
                </div>
              </div>
            ) : (
              <div className="flex h-full flex-col justify-between transition-opacity duration-300">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b hairline-light pb-4">
                    <span className="inline-flex items-center gap-2 rounded-full bg-coral-wash px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
                      <ActiveIcon className="h-3.5 w-3.5 text-cerulean" />
                      {activeFinish.category}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-cerulean">
                      {activeFinish.standard}
                    </span>
                  </div>

                  <h2 className="mt-6 font-display text-3xl font-normal text-ink sm:text-4xl">
                    {activeFinish.name}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-ash sm:text-base">
                    {activeFinish.summary}
                  </p>

                  <div className="mt-7 grid grid-cols-1 gap-5 border-t hairline-light pt-5 sm:grid-cols-3">
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ash">
                        Substrates
                      </div>
                      <div className="mt-1 text-xs font-medium text-ink">
                        {activeFinish.substrates}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ash">
                        GSM Window
                      </div>
                      <div className="mt-1 text-xs font-semibold text-cerulean">
                        {activeFinish.gsmWindow}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ash">
                        Durability
                      </div>
                      <div className="mt-1 text-xs font-semibold text-ink">
                        {activeFinish.washDurability}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex justify-end border-t hairline-light pt-4">
                  <Link
                    href="/start"
                    className="rounded-full bg-coral-wash px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-cerulean transition-colors hover:bg-cerulean hover:text-white"
                  >
                    Request Swatch →
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
