'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { AdvantageBlueprintCard } from '@/components/ui/AdvantageBlueprintCard';
import {
  BUYER_ADVANTAGES,
  PRODUCT_CATEGORIES,
  SPECIALISATIONS,
  type SpecialisationItem,
} from '@/data/manufacturer';

type SpecTab = 'All' | SpecialisationItem['group'] | 'Programmes';
const TABS: readonly { readonly id: SpecTab; readonly label: string }[] = [
  { id: 'All', label: 'Featured' },
  { id: 'Categories', label: 'Garment Lines' },
  { id: 'Models', label: 'OEM & ODM' },
  { id: 'Ateliers', label: 'Craft & Wash' },
  { id: 'Programmes', label: 'MOQs & Lead Time' },
];

const CORE_ADVANTAGES = BUYER_ADVANTAGES.slice(0, 6);

export function CapabilitiesSection() {
  const [activeTab, setActiveTab] = useState<SpecTab>('All');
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
    activeTab === 'All'
      ? SPECIALISATIONS.slice(0, 6)
      : activeTab === 'Programmes'
        ? []
        : SPECIALISATIONS.filter((item) => item.group === activeTab);

  return (
    <>
      {/* 1. CURATED SPECIALISATIONS & MOQ MATRIX */}
      <section className="atelier-glow-coral border-b hairline-light bg-paper py-10 text-ink sm:py-14">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-12">
          <div
            role="tablist"
            aria-label="Filter capabilities and MOQ specifications"
            className="flex flex-wrap gap-2"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-full border px-4 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.13em] transition-colors ${
                    active
                      ? 'border-cerulean bg-cerulean text-white'
                      : 'border-cerulean/20 bg-bone text-ash hover:border-coral hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {activeTab === 'Programmes' ? (
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {PRODUCT_CATEGORIES.map((cat) => (
                <article
                  key={cat.slug}
                  className="atelier-card flex flex-col justify-between overflow-hidden rounded-3xl border border-cerulean/15 bg-bone/90 sm:flex-row"
                >
                  <div className="h-44 shrink-0 overflow-hidden bg-stone sm:h-auto sm:w-40">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="h-full w-full object-cover object-top"
                      decoding="async"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-cerulean">
                        {cat.division}
                      </span>
                      <h2 className="mt-1 font-display text-2xl font-medium text-ink">
                        {cat.name}
                      </h2>

                      <div className="mt-3 grid grid-cols-3 gap-2 border-y hairline-light py-2.5 text-[11px]">
                        <div>
                          <div className="text-[9.5px] uppercase tracking-[0.12em] text-ash">
                            MOQ
                          </div>
                          <div className="font-semibold text-ink">{cat.moq}</div>
                        </div>
                        <div>
                          <div className="text-[9.5px] uppercase tracking-[0.12em] text-ash">
                            GSM
                          </div>
                          <div className="font-semibold text-ink">{cat.gsmRange}</div>
                        </div>
                        <div>
                          <div className="text-[9.5px] uppercase tracking-[0.12em] text-ash">
                            Lead Time
                          </div>
                          <div className="font-semibold text-cerulean">{cat.leadTime}</div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3.5 flex items-center justify-end">
                      <Link
                        href={`/start?category=${encodeURIComponent(cat.name)}`}
                        className="inline-flex items-center gap-1 text-[10.5px] font-semibold uppercase tracking-[0.13em] text-cerulean hover:underline"
                      >
                        Quote Style <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSpecs.map((item) => (
                <article
                  key={item.id}
                  className="atelier-card group overflow-hidden rounded-3xl border border-cerulean/15 bg-bone/85 transition-all duration-300 hover:-translate-y-1 hover:border-cerulean"
                >
                  <div className="h-48 overflow-hidden bg-stone">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      decoding="async"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-cerulean">
                      {item.badge}
                    </span>
                    <h2 className="mt-1 font-display text-2xl font-medium text-ink transition-colors group-hover:text-cerulean">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ash">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 2. SIX MANUFACTURING PILLARS (ZERO DUPLICATED TEXT) */}
      <section className="atelier-weave bg-bone py-12 text-ink sm:py-16">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-12">
          <div
            ref={advRef}
            onMouseEnter={() => setAdvPaused(true)}
            onMouseLeave={() => setAdvPaused(false)}
          >
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-cerulean">
                Manufacturing Pillars
              </p>
              <h2 className="mt-2 font-display text-3xl font-normal sm:text-4xl">
                Six advantages in{' '}
                <span className="italic text-cerulean">every production run</span>.
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <AdvantageBlueprintCard
                  advantage={activeAdvantage}
                  index={activeAdvIdx}
                  total={CORE_ADVANTAGES.length}
                />
              </div>

              <div className="flex flex-col justify-between gap-2.5 lg:col-span-6">
                {CORE_ADVANTAGES.map((adv, idx) => {
                  const isActive = idx === activeAdvIdx;
                  return (
                    <button
                      key={adv.code}
                      type="button"
                      onClick={() => setActiveAdvIdx(idx)}
                      className={`group relative flex items-center gap-4 overflow-hidden rounded-2xl border px-5 py-4 text-left transition-all duration-300 ${
                        isActive
                          ? 'border-cerulean/45 bg-paper shadow-xs'
                          : 'hairline-light bg-paper/55 opacity-80 hover:border-cerulean/30 hover:bg-paper hover:opacity-100'
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold transition-colors ${
                          isActive
                            ? 'bg-cerulean text-white'
                            : 'bg-sand text-cerulean'
                        }`}
                      >
                        {adv.code}
                      </span>

                      <span
                        className={`font-display text-xl font-medium transition-colors sm:text-2xl ${
                          isActive ? 'text-cerulean' : 'text-ink group-hover:text-cerulean'
                        }`}
                      >
                        {adv.title}
                      </span>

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
    </>
  );
}
