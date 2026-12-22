'use client';

import {
  Check,
  Droplets,
  Flame,
  Layers,
  ShieldCheck,
  Sun,
  Wind,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import {
  FABRIC_FINISHES,
  FAST_TRACK_PHASES,
  QUALITY_CHECKPOINTS,
} from '@/data/manufacturer';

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

export function FinishesAndProcessSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isHandoff, setIsHandoff] = useState(false);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  const activeFinish = FABRIC_FINISHES[activeIdx] ?? FABRIC_FINISHES[0]!;
  const ActiveIcon = getFinishIcon(activeFinish.id);

  // Pause hands-off cycling when section is off-screen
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

  // Hands-off auto-cycle across the 6 fabric treatments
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
    <>
      {/* 1. SPECIAL MECHANICAL & CHEMICAL FABRIC FINISHES (Hands-off Skeleton Handoff) */}
      <section
        id="finishes"
        ref={sectionRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="border-b hairline-light bg-sand py-28 text-ink lg:py-36"
      >
        <div className="mx-auto max-w-[1360px] px-6 lg:px-12">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cerulean">
                  Wet Processing &amp; Finishes
                </p>
                <h2 className="mt-2 font-display text-4xl font-normal leading-tight sm:text-5xl">
                  Fabric treatments tested to{' '}
                  <span className="italic text-cerulean">ISO &amp; AATCC</span> standards.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-ash">
                Performance jerseys, ski outerwear, medical scrubs, and enzyme-washed
                hoodies finished with ZDHC-compliant chemistry in-house.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left selector list with hands-off progress bar */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {FABRIC_FINISHES.map((fin, idx) => {
                const Icon = getFinishIcon(fin.id);
                const selected = idx === activeIdx;
                return (
                  <button
                    key={fin.id}
                    type="button"
                    onClick={() => triggerHandoff(idx)}
                    className={`relative flex items-center justify-between overflow-hidden rounded-xl border p-4 text-left transition-colors ${
                      selected
                        ? 'border-cerulean bg-paper'
                        : 'hairline-light bg-bone/85 hover:border-cerulean/50 hover:bg-paper'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
                          selected
                            ? 'border-cerulean bg-cerulean text-white'
                            : 'hairline-light bg-paper text-cerulean'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-ink sm:text-sm">
                          {fin.name}
                        </div>
                        <div className="mt-0.5 text-[11px] text-ash">
                          {fin.standard}
                        </div>
                      </div>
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

            {/* Right detail panel with proportional Skeleton Shimmer handoff */}
            <div className="flex min-h-[380px] flex-col justify-between rounded-2xl border hairline-light bg-paper p-8 lg:col-span-7 lg:p-12">
              {isHandoff ? (
                <div aria-busy="true" className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="skeleton-shimmer h-6 w-28 rounded-full" />
                      <div className="skeleton-shimmer h-4 w-40 rounded-md" />
                    </div>
                    <div className="skeleton-shimmer mt-7 h-10 w-3/4 rounded-lg" />
                    <div className="skeleton-shimmer mt-5 h-4 w-full rounded-md" />
                    <div className="skeleton-shimmer mt-2.5 h-4 w-5/6 rounded-md" />
                    <div className="mt-8 grid grid-cols-1 gap-6 border-y hairline-light py-6 sm:grid-cols-3">
                      <div className="space-y-2">
                        <div className="skeleton-shimmer h-3 w-20 rounded-md" />
                        <div className="skeleton-shimmer h-4 w-full rounded-md" />
                      </div>
                      <div className="space-y-2">
                        <div className="skeleton-shimmer h-3 w-20 rounded-md" />
                        <div className="skeleton-shimmer h-4 w-24 rounded-md" />
                      </div>
                      <div className="space-y-2">
                        <div className="skeleton-shimmer h-3 w-24 rounded-md" />
                        <div className="skeleton-shimmer h-4 w-28 rounded-md" />
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 flex items-center justify-between">
                    <div className="flex gap-2">
                      <div className="skeleton-shimmer h-7 w-28 rounded-full" />
                      <div className="skeleton-shimmer h-7 w-28 rounded-full" />
                    </div>
                    <div className="skeleton-shimmer h-4 w-24 rounded-md" />
                  </div>
                </div>
              ) : (
                <div className="flex h-full flex-col justify-between transition-opacity duration-300">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full border border-coral/50 bg-coral/20 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
                        <ActiveIcon className="h-3.5 w-3.5 text-cerulean" />
                        {activeFinish.category}
                      </span>
                      <span className="text-xs font-semibold text-cerulean">
                        {activeFinish.standard}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-3xl font-normal text-ink sm:text-4xl">
                      {activeFinish.name}
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-ash sm:text-base">
                      {activeFinish.summary}
                    </p>

                    <div className="mt-8 grid grid-cols-1 gap-6 border-y hairline-light py-6 sm:grid-cols-3">
                      <div>
                        <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ash">
                          Substrates
                        </div>
                        <div className="mt-1.5 text-xs font-medium text-ink">
                          {activeFinish.substrates}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ash">
                          GSM Window
                        </div>
                        <div className="mt-1.5 text-xs font-semibold text-cerulean">
                          {activeFinish.gsmWindow}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ash">
                          Wash Retention
                        </div>
                        <div className="mt-1.5 text-xs font-semibold text-ink">
                          {activeFinish.washDurability}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2">
                      {activeFinish.applications.map((app) => (
                        <span
                          key={app}
                          className="rounded-full border hairline-light bg-bone px-3.5 py-1 text-[11px] text-ink"
                        >
                          {app}
                        </span>
                      ))}
                    </div>
                    <a
                      href="#start"
                      className="text-[11px] font-semibold uppercase tracking-[0.14em] text-cerulean hover:underline"
                    >
                      Request Swatch →
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. 3-STEP PRODUCTION TIMELINE + OPEN 6-GATE QUALITY CHECKLIST */}
      <section id="process" className="border-b hairline-light bg-paper py-28 text-ink lg:py-36">
        <div className="mx-auto max-w-[1360px] px-6 lg:px-12">
          <ScrollReveal>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cerulean">
                Production Workflow
              </p>
              <h2 className="mt-2 font-display text-4xl font-normal leading-tight sm:text-5xl">
                From blueprint to{' '}
                <span className="italic text-cerulean">door-to-door dispatch</span>.
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={90}>
            <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
              {FAST_TRACK_PHASES.map((phase) => (
                <div
                  key={phase.phase}
                  className="flex flex-col justify-between rounded-2xl border hairline-light bg-bone p-8 transition-colors hover:border-cerulean"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-cerulean">
                        {phase.phase}
                      </span>
                      <span className="rounded-full bg-coral/25 px-3 py-1 text-[11px] font-semibold text-ink">
                        {phase.tat}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-3xl font-medium text-ink">
                      {phase.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ash">
                      {phase.subtitle}
                    </p>

                    <ul className="mt-6 space-y-3 border-t hairline-light pt-5">
                      {phase.checklist.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-ink">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cerulean" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t hairline-light pt-4 text-[11px] italic text-ash">
                    * {phase.note}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Open Typographic 6-Stage Quality Row */}
          <ScrollReveal delayMs={120}>
            <div id="quality" className="mt-24 border-t hairline-light pt-16">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cerulean">
                    Quality Assurance · AQL 2.5
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-normal sm:text-4xl">
                    Six checkpoints before{' '}
                    <span className="italic text-cerulean">one carton seals</span>.
                  </h3>
                </div>
                <div className="flex gap-8 text-sm">
                  <div>
                    <span className="font-display text-3xl font-medium text-cerulean">2.5</span>
                    <span className="ml-2 text-xs uppercase tracking-[0.12em] text-ash">AQL</span>
                  </div>
                  <div>
                    <span className="font-display text-3xl font-medium text-cerulean">&lt;0.4%</span>
                    <span className="ml-2 text-xs uppercase tracking-[0.12em] text-ash">Defect Rate</span>
                  </div>
                  <div>
                    <span className="font-display text-3xl font-medium text-cerulean">98.4%</span>
                    <span className="ml-2 text-xs uppercase tracking-[0.12em] text-ash">On-Time</span>
                  </div>
                </div>
              </div>

              <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                {QUALITY_CHECKPOINTS.map((gate) => (
                  <div key={gate.stage} className="border-t hairline-light pt-5">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="font-semibold uppercase tracking-[0.14em] text-cerulean">
                        {gate.stage}
                      </span>
                      <span className="font-semibold text-ash">{gate.metric}</span>
                    </div>
                    <h4 className="mt-2 font-display text-xl font-medium text-ink">
                      {gate.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-ash">
                      {gate.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
