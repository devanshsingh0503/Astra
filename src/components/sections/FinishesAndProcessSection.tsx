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
import { QualityConveyorStage } from '@/components/ui/QualityConveyorStage';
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
        className="atelier-weave border-b hairline-light bg-sand py-16 text-ink sm:py-24 lg:py-36"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-12">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-cerulean/20 bg-paper px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-cerulean">
                  <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                  Wet Processing &amp; Finishes
                </span>
                <h2 className="mt-3 font-display text-3xl font-normal leading-tight sm:text-4xl lg:text-5xl">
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

          <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-14 sm:gap-8 lg:grid-cols-12">
            {/* Left selector list (2-col compact on phones/tablets so detail card stays visible below) */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:col-span-5 lg:grid-cols-1">
              {FABRIC_FINISHES.map((fin, idx) => {
                const Icon = getFinishIcon(fin.id);
                const selected = idx === activeIdx;
                return (
                  <button
                    key={fin.id}
                    type="button"
                    onClick={() => triggerHandoff(idx)}
                    className={`relative flex items-center justify-between overflow-hidden rounded-2xl border p-3 text-left transition-all duration-300 sm:p-4 ${
                      selected
                        ? 'atelier-card border-cerulean bg-paper'
                        : 'hairline-light bg-bone/90 hover:border-cerulean/50 hover:bg-paper'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 sm:gap-3.5">
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-colors sm:h-9 sm:w-9 ${
                          selected
                            ? 'border-cerulean bg-gradient-to-br from-[#226192] to-[#173F62] text-white'
                            : 'hairline-light bg-paper text-cerulean'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="line-clamp-2 text-[11px] font-semibold leading-snug text-ink sm:line-clamp-1 sm:text-sm">
                          {fin.name}
                        </div>
                        <div className="mt-0.5 hidden truncate text-[11px] text-ash sm:block">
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

            {/* Right detail panel with Royal Cerulean Header Strip & Skeleton Handoff */}
            <div className="atelier-card flex min-h-[390px] flex-col justify-between overflow-hidden rounded-3xl border border-cerulean/18 bg-paper lg:col-span-7">
              {isHandoff ? (
                <div aria-busy="true" className="flex h-full flex-col justify-between p-8 lg:p-12">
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
                    <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-[#173F62] via-[#1C4D77] to-[#226192] px-7 py-4 text-paper lg:px-10">
                      <span className="inline-flex items-center gap-2 rounded-full bg-coral px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
                        <ActiveIcon className="h-3.5 w-3.5 text-ink" />
                        {activeFinish.category}
                      </span>
                      <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#F6B292]">
                        {activeFinish.standard}
                      </span>
                    </div>

                    <div className="px-7 pt-7 lg:px-10">
                      <h3 className="font-display text-3xl font-normal text-ink sm:text-4xl">
                        {activeFinish.name}
                      </h3>

                      <p className="mt-3.5 text-sm leading-relaxed text-ash sm:text-base">
                        {activeFinish.summary}
                      </p>

                      <div className="mt-7 grid grid-cols-1 gap-6 border-y hairline-light py-5 sm:grid-cols-3">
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
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 px-7 pb-7 lg:px-10">
                    <div className="flex flex-wrap items-center gap-2">
                      {activeFinish.applications.map((app) => (
                        <span
                          key={app}
                          className="rounded-full border border-cerulean/15 bg-bone px-3.5 py-1 text-[11px] font-medium text-ink"
                        >
                          {app}
                        </span>
                      ))}
                    </div>
                    <a
                      href="#start"
                      className="rounded-full bg-coral-wash px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-cerulean transition-colors hover:bg-cerulean hover:text-white"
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

      {/* 2. 3-STEP PRODUCTION TIMELINE + INTERACTIVE CONVEYOR QC PASSBOOK */}
      <section id="process" className="atelier-glow-coral border-b hairline-light bg-paper py-16 text-ink sm:py-24 lg:py-36">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-12">
          <ScrollReveal>
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-coral-wash px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                Production Workflow
              </span>
              <h2 className="mt-3 font-display text-4xl font-normal leading-tight sm:text-5xl">
                From blueprint to{' '}
                <span className="italic text-cerulean">door-to-door dispatch</span>.
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={90}>
            <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
              {FAST_TRACK_PHASES.map((phase, phaseIdx) => (
                <div
                  key={phase.phase}
                  className="atelier-card relative flex flex-col justify-between overflow-hidden rounded-3xl border border-cerulean/15 bg-bone p-8 transition-all duration-300 hover:-translate-y-1 hover:border-cerulean"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cerulean via-coral to-cerulean"
                  />
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-cerulean/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-cerulean">
                        {phase.phase}
                      </span>
                      <span className="rounded-full bg-coral-wash px-3 py-1 text-[11px] font-semibold text-ink">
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
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-cerulean/12 text-cerulean">
                            <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t hairline-light pt-4 text-[11px] italic text-ash">
                    <span>* {phase.note}</span>
                    <span className="font-mono text-[10px] not-italic font-semibold text-cerulean/60">
                      0{phaseIdx + 1}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Interactive Conveyor Belt & 6-Gate Quality Passbook */}
          <ScrollReveal delayMs={120}>
            <div id="quality" className="mt-20 border-t hairline-light pt-14">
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
                <div className="flex flex-wrap gap-3 text-sm">
                  <div className="flex items-baseline gap-2 rounded-2xl border hairline-light bg-bone px-4 py-2">
                    <span className="font-display text-2xl font-medium text-cerulean">2.5</span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ash">
                      AQL
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2 rounded-2xl border hairline-light bg-bone px-4 py-2">
                    <span className="font-display text-2xl font-medium text-cerulean">&lt;0.4%</span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ash">
                      Defect Rate
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2 rounded-2xl border hairline-light bg-bone px-4 py-2">
                    <span className="font-display text-2xl font-medium text-cerulean">98.4%</span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ash">
                      On-Time
                    </span>
                  </div>
                </div>
              </div>

              <QualityConveyorStage checkpoints={QUALITY_CHECKPOINTS} />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
