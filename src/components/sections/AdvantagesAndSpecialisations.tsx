'use client';

import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { AdvantageBlueprintCard } from '@/components/ui/AdvantageBlueprintCard';
import { MagneticAction } from '@/components/ui/MagneticAction';
import {
  BUYER_ADVANTAGES,
  SPECIALISATIONS,
  type SpecialisationItem,
} from '@/data/manufacturer';

type SpecGroup = 'All' | SpecialisationItem['group'];
const GROUPS: readonly SpecGroup[] = ['All', 'Categories', 'Models', 'Ateliers'];
const CORE_ADVANTAGES = BUYER_ADVANTAGES.slice(0, 6);

export function AdvantagesAndSpecialisations() {
  const [activeGroup, setActiveGroup] = useState<SpecGroup>('All');
  const advRef = useRef<HTMLDivElement | null>(null);
  const [activeAdvIdx, setActiveAdvIdx] = useState(0);
  const [advInView, setAdvInView] = useState(false);
  const [advPaused, setAdvPaused] = useState(false);

  useEffect(() => {
    const node = advRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => setAdvInView(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!advInView || advPaused) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setTimeout(() => {
      setActiveAdvIdx((idx) => (idx + 1) % CORE_ADVANTAGES.length);
    }, 3800);

    return () => window.clearTimeout(timer);
  }, [activeAdvIdx, advInView, advPaused]);

  const activeAdvantage = CORE_ADVANTAGES[activeAdvIdx] ?? CORE_ADVANTAGES[0]!;

  const filteredSpecs =
    activeGroup === 'All'
      ? SPECIALISATIONS.slice(0, 6)
      : SPECIALISATIONS.filter((item) => item.group === activeGroup);

  return (
    <>
      {/* 1. ABOUT & ANIMATED GARMENT BLUEPRINT ADVANTAGES DECK */}
      <section id="about" className="atelier-weave border-b hairline-light bg-bone py-16 text-ink sm:py-24 lg:py-36">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:gap-5 lg:col-span-6">
              <div className="atelier-card overflow-hidden rounded-3xl border border-cerulean/15 bg-paper p-2 sm:col-span-7">
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src="/images/hero-craft.avif"
                    alt="Pattern drafting and fabric cutting studio"
                    className="h-64 w-full object-cover object-top transition-transform duration-700 hover:scale-105 sm:h-[380px] lg:h-[430px]"
                    decoding="async"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:col-span-5 sm:flex sm:flex-col sm:gap-5">
                <div className="atelier-card overflow-hidden rounded-3xl border border-cerulean/15 bg-paper p-2">
                  <div className="overflow-hidden rounded-2xl">
                    <img
                      src="/images/ng-ethical-women.jpg"
                      alt="Women-empowered ethical garment stitching floor in India"
                      className="h-52 w-full object-cover object-top transition-transform duration-700 hover:scale-105 sm:h-[195px] lg:h-[228px]"
                      decoding="async"
                    />
                  </div>
                </div>
                <div className="atelier-card flex flex-1 flex-col justify-center rounded-3xl border border-cerulean/15 border-l-4 border-l-coral bg-gradient-to-br from-paper via-paper to-coral-wash/55 p-5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cerulean">
                    Atelier Promise
                  </span>
                  <div className="mt-1 font-display text-2xl font-medium text-ink">
                    Direct Factory
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ash">
                    Zero buying-agent markups and strict NDA confidentiality from
                    sketch to shipment.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cerulean">
                Integrated Manufacturing · Noida &amp; Ludhiana
              </p>
              <h2 className="mt-3 font-display text-4xl font-normal leading-[1.04] sm:text-5xl">
                Your product development{' '}
                <span className="italic text-cerulean">partner</span>, not just a
                production floor.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ash">
                Astra unites boutique woven tailoring in Noida NCR with high-capacity
                knitting, sublimation printing, and wet processing in Ludhiana—keeping
                pattern makers, quality auditors, and export logistics under one roof.
              </p>

              <div className="mt-8 space-y-3">
                {[
                  '100% direct factory pricing with zero buying-agent fees',
                  'Women empowerment across sewing and supervisory tiers',
                  'Fair wages, safe ventilation, and zero child labour',
                ].map((point) => (
                  <div key={point} className="flex items-center gap-3 text-sm text-ink">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-cerulean" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap gap-4">
                <MagneticAction
                  href="#start"
                  className="inline-flex items-center gap-2 rounded-full bg-cerulean px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-cerulean-deep"
                >
                  Start a Collection
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </MagneticAction>
                <MagneticAction
                  href="#specialisations"
                  className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-paper px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:border-cerulean hover:text-cerulean"
                >
                  Explore Capabilities
                </MagneticAction>
              </div>
            </div>
          </div>

          {/* 6 Core Advantages — Interactive Stitch-Loom & Blueprint Stage */}
          <div
            ref={advRef}
            onMouseEnter={() => setAdvPaused(true)}
            onMouseLeave={() => setAdvPaused(false)}
            className="mt-28 border-t hairline-light pt-16"
          >
            {/* Header + Running-Stitch Node Stepper */}
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cerulean">
                  Manufacturing Pillars
                </p>
                <h3 className="mt-2 font-display text-3xl font-normal sm:text-4xl">
                  Six advantages stitched into{' '}
                  <span className="italic text-cerulean">every production run</span>.
                </h3>
              </div>

              {/* Animated Tailor's Stitch Thread Node Track */}
              <div
                aria-label="Manufacturing pillar stepper"
                className="relative flex items-center gap-2 sm:gap-3"
              >
                {CORE_ADVANTAGES.map((adv, idx) => {
                  const isActive = idx === activeAdvIdx;
                  const isPast = idx < activeAdvIdx;
                  return (
                    <div key={adv.code} className="flex items-center gap-2 sm:gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveAdvIdx(idx)}
                        aria-label={`Select pillar ${adv.code}: ${adv.title}`}
                        className={`relative flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-semibold transition-all duration-300 ${
                          isActive
                            ? 'scale-110 bg-cerulean text-white ring-4 ring-coral/30'
                            : isPast
                              ? 'border border-cerulean/40 bg-paper text-cerulean'
                              : 'border hairline-light bg-paper/70 text-ash hover:border-cerulean/50 hover:text-ink'
                        }`}
                      >
                        {adv.code}
                      </button>
                      {idx < CORE_ADVANTAGES.length - 1 && (
                        <div className="hidden h-[2px] w-6 overflow-hidden rounded-full bg-ink/12 sm:block">
                          <div
                            className={`h-full transition-all duration-500 ${
                              isPast
                                ? 'w-full bg-cerulean'
                                : isActive
                                  ? 'w-1/2 bg-coral'
                                  : 'w-0 bg-coral'
                            }`}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Asymmetric Split: Left Animated Blueprint Stage + Right 2x3 Interactive Grid */}
            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <AdvantageBlueprintCard
                  advantage={activeAdvantage}
                  index={activeAdvIdx}
                  total={CORE_ADVANTAGES.length}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                {CORE_ADVANTAGES.map((adv, idx) => {
                  const isActive = idx === activeAdvIdx;
                  return (
                    <button
                      key={adv.code}
                      type="button"
                      onClick={() => setActiveAdvIdx(idx)}
                      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-5 text-left transition-all duration-500 ${
                        isActive
                          ? '-translate-y-0.5 border-cerulean/45 bg-paper shadow-[0_8px_24px_-8px_rgba(34,97,146,0.18)] opacity-100'
                          : 'hairline-light bg-paper/55 opacity-75 hover:border-cerulean/30 hover:bg-paper hover:opacity-100'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold transition-colors ${
                              isActive
                                ? 'bg-cerulean text-white'
                                : 'bg-sand text-cerulean'
                            }`}
                          >
                            {adv.code}
                          </span>
                          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ash">
                            {adv.sourceTag}
                          </span>
                        </div>

                        <h4
                          className={`mt-3.5 font-display text-2xl font-medium transition-colors ${
                            isActive ? 'text-cerulean' : 'text-ink group-hover:text-cerulean'
                          }`}
                        >
                          {adv.title}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-ash sm:text-[13px]">
                          {adv.description}
                        </p>
                      </div>

                      {isActive && advInView && !advPaused && (
                        <span
                          key={`adv-bar-${activeAdvIdx}`}
                          aria-hidden="true"
                          className="animate-adv-progress absolute inset-x-0 bottom-0 h-0.5 bg-coral"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CAPABILITIES & SPECIALISATIONS (Spacious 3-Column Grid) */}
      <section
        id="specialisations"
        className="atelier-glow-coral border-b hairline-light bg-paper py-16 text-ink sm:py-24 lg:py-36"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-coral-wash px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                In-House Capabilities
              </span>
              <h2 className="mt-3 font-display text-4xl font-normal leading-tight sm:text-5xl">
                Core specialisations{' '}
                <span className="italic text-cerulean">under one roof</span>.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter specialisations"
              className="flex flex-wrap gap-2"
            >
              {GROUPS.map((group) => {
                const active = activeGroup === group;
                return (
                  <MagneticAction
                    key={group}
                    role="tab"
                    aria-selected={active}
                    strength={0.2}
                    onClick={() => setActiveGroup(group)}
                    className={`rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                      active
                        ? 'border-cerulean bg-gradient-to-r from-[#226192] to-[#173F62] text-white shadow-sm'
                        : 'border-cerulean/20 bg-bone text-ash hover:border-coral hover:bg-coral-wash/50 hover:text-ink'
                    }`}
                  >
                    {group}
                  </MagneticAction>
                );
              })}
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSpecs.map((item) => (
              <article
                key={item.id}
                className="atelier-card group overflow-hidden rounded-3xl border border-cerulean/15 bg-bone/85 transition-all duration-300 hover:-translate-y-1 hover:border-cerulean"
              >
                <div className="relative h-60 overflow-hidden bg-stone">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    decoding="async"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#173F62]/55 via-[#173F62]/15 to-transparent"
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-white/60 bg-paper/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-cerulean shadow-xs">
                    {item.badge}
                  </span>
                  <span className="absolute bottom-3.5 right-4 rounded-full bg-coral px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink opacity-95 transition-transform duration-300 group-hover:translate-x-0.5">
                    {item.group}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl font-medium text-ink transition-colors group-hover:text-cerulean">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ash">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
