'use client';

import { ArrowUpRight, CheckCircle2, Shield } from 'lucide-react';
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
      ? SPECIALISATIONS
      : SPECIALISATIONS.filter((item) => item.group === activeGroup);

  return (
    <>
      {/* 1. ABOUT & ZERO-MEDIATOR ETHICAL FACTORY */}
      <section id="about" className="border-b hairline-light bg-paper py-24 text-ink">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="grid grid-cols-12 gap-4 lg:col-span-6">
              <div className="col-span-7 overflow-hidden border hairline-light">
                <img
                  src="/images/hero-craft.avif"
                  alt="Pattern drafting and fabric cutting studio"
                  className="h-[420px] w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  decoding="async"
                />
              </div>
              <div className="col-span-5 flex flex-col gap-4">
                <div className="overflow-hidden border hairline-light">
                  <img
                    src="/images/ng-ethical-women.jpg"
                    alt="Women-empowered ethical garment stitching floor in India"
                    className="h-[220px] w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                    decoding="async"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between border border-coral/50 bg-coral/20 p-5 text-ink">
                  <Shield className="h-5 w-5 text-cerulean" />
                  <div>
                    <div className="font-display text-2xl font-medium text-ink">
                      Direct Factory
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-ink/85">
                      Dealing factory-direct removes buying-agent commissions and keeps
                      your seasonal tech packs strictly internal.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cerulean">
                Integrated Manufacturing · Zero Middlemen
              </p>
              <h2 className="mt-3 font-display text-4xl font-normal leading-[1.03] sm:text-5xl">
                Your product development{' '}
                <span className="italic text-cerulean">partner</span>, not just a
                production floor.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-ash sm:text-base">
                Astra brings together boutique woven tailoring in Noida NCR with
                high-capacity knitting, sublimation printing, and garment washing in
                Ludhiana. Your merchandiser, pattern master, quality auditor, and
                export coordinator sit under one accountable roof.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  '100% direct factory pricing with zero broker fees',
                  'Strict NDA confidentiality from sketch to bulk dispatch',
                  'Women empowerment across sewing and supervisory roles',
                  'Fair wage payroll, safe ventilation, and zero child labour',
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-2.5 border hairline-light bg-bone p-3.5"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cerulean" />
                    <span className="text-xs leading-snug text-ink">{point}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#resources"
                  className="inline-flex items-center gap-2 bg-cerulean px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-cerulean-deep"
                >
                  View Compliance Pack
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="#specialisations"
                  className="inline-flex items-center gap-2 border border-ink/25 bg-bone px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:border-cerulean hover:text-cerulean"
                >
                  Explore Capabilities
                </a>
              </div>
            </div>
          </div>

          {/* 2. 12 BUYER ADVANTAGES GRID */}
          <div className="mt-24 border-t hairline-light pt-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cerulean">
                  Buyer Advantages
                </p>
                <h3 className="mt-2 font-display text-3xl font-normal sm:text-4xl">
                  Twelve reasons international labels{' '}
                  <span className="italic text-cerulean">partner long term</span>.
                </h3>
              </div>
              <span className="text-xs font-medium text-ash">
                Verifiable via factory visit &amp; audit records
              </span>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {BUYER_ADVANTAGES.map((adv) => (
                <div
                  key={adv.code}
                  className="group flex flex-col justify-between border hairline-light bg-bone p-6 transition-all duration-300 hover:border-cerulean hover:bg-white"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-cerulean">
                        {adv.code}
                      </span>
                      <span className="bg-coral/25 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-ink">
                        {adv.sourceTag}
                      </span>
                    </div>
                    <h4 className="mt-4 font-display text-2xl font-medium text-ink transition-colors group-hover:text-cerulean">
                      {adv.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-ash">
                      {adv.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. FILTERABLE IN-HOUSE SPECIALISATIONS */}
      <section
        id="specialisations"
        className="border-b hairline-light bg-sand py-24 text-ink"
      >
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cerulean">
                In-House Capabilities
              </p>
              <h2 className="mt-2 font-display text-4xl font-normal leading-tight sm:text-5xl">
                Twelve core specialisations{' '}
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
                    className={`border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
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

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredSpecs.map((item) => (
              <article
                key={item.id}
                className="group overflow-hidden border hairline-light bg-paper transition-colors hover:border-cerulean"
              >
                <div className="relative h-52 overflow-hidden bg-stone">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    decoding="async"
                  />
                  <span className="absolute left-3.5 top-3.5 border border-ink/15 bg-paper/95 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-cerulean">
                    {item.badge}
                  </span>
                </div>
                <div className="p-5">
                  <div className="text-[10px] font-medium uppercase tracking-[0.14em] text-ash">
                    {item.group}
                  </div>
                  <h3 className="mt-1.5 font-display text-2xl font-medium text-ink transition-colors group-hover:text-cerulean">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ash">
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
