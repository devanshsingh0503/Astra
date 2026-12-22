'use client';

import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import {
  BUYER_ADVANTAGES,
  SPECIALISATIONS,
  type SpecialisationItem,
} from '@/data/manufacturer';

type SpecGroup = 'All' | SpecialisationItem['group'];
const GROUPS: readonly SpecGroup[] = ['All', 'Categories', 'Models', 'Ateliers'];

export function AdvantagesAndSpecialisations() {
  const [activeGroup, setActiveGroup] = useState<SpecGroup>('All');

  const filteredSpecs =
    activeGroup === 'All'
      ? SPECIALISATIONS.slice(0, 6)
      : SPECIALISATIONS.filter((item) => item.group === activeGroup);

  return (
    <>
      {/* 1. ABOUT & 6 KEY ADVANTAGES (Spacious, Unboxed Editorial Layout) */}
      <section id="about" className="border-b hairline-light bg-bone py-28 text-ink lg:py-36">
        <div className="mx-auto max-w-[1360px] px-6 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="grid grid-cols-12 gap-5 lg:col-span-6">
              <div className="col-span-7 overflow-hidden rounded-2xl">
                <img
                  src="/images/hero-craft.avif"
                  alt="Pattern drafting and fabric cutting studio"
                  className="h-[440px] w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  decoding="async"
                />
              </div>
              <div className="col-span-5 flex flex-col gap-5">
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src="/images/ng-ethical-women.jpg"
                    alt="Women-empowered ethical garment stitching floor in India"
                    className="h-[240px] w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                    decoding="async"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center rounded-2xl border-l-4 border-coral bg-paper p-5">
                  <div className="font-display text-2xl font-medium text-ink">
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
                <a
                  href="#start"
                  className="inline-flex items-center gap-2 rounded-full bg-cerulean px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-cerulean-deep"
                >
                  Start a Collection
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="#specialisations"
                  className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-paper px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:border-cerulean hover:text-cerulean"
                >
                  Explore Capabilities
                </a>
              </div>
            </div>
          </div>

          {/* 6 Core Advantages (Open 3x2 Typographic Grid — Replaces 12 cramped boxes) */}
          <div className="mt-24 border-t hairline-light pt-16">
            <div className="grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {BUYER_ADVANTAGES.slice(0, 6).map((adv) => (
                <div key={adv.code} className="group">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-cerulean">
                      {adv.code}
                    </span>
                    <span className="h-px flex-1 bg-ink/10" />
                    <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-ash">
                      {adv.sourceTag}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-medium text-ink transition-colors group-hover:text-cerulean">
                    {adv.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ash">
                    {adv.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. CAPABILITIES & SPECIALISATIONS (Spacious 3-Column Grid) */}
      <section
        id="specialisations"
        className="border-b hairline-light bg-sand py-28 text-ink lg:py-36"
      >
        <div className="mx-auto max-w-[1360px] px-6 lg:px-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cerulean">
                In-House Capabilities
              </p>
              <h2 className="mt-2 font-display text-4xl font-normal leading-tight sm:text-5xl">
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
                  <button
                    key={group}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setActiveGroup(group)}
                    className={`rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                      active
                        ? 'border-cerulean bg-cerulean text-white'
                        : 'border-ink/20 bg-paper text-ash hover:border-cerulean hover:text-ink'
                    }`}
                  >
                    {group}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSpecs.map((item) => (
              <article
                key={item.id}
                className="group overflow-hidden rounded-2xl border hairline-light bg-paper transition-colors hover:border-cerulean"
              >
                <div className="relative h-60 overflow-hidden bg-stone">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    decoding="async"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-paper/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-cerulean">
                    {item.badge}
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
