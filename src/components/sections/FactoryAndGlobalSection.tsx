'use client';

import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Globe2,
  Quote,
  Ship,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import {
  EXPORT_LOGISTICS_CORRIDORS,
  FACTORY_DEPARTMENTS,
  TESTIMONIALS,
} from '@/data/manufacturer';

const FEATURED_DEPARTMENTS = FACTORY_DEPARTMENTS.slice(0, 6);

export function FactoryAndGlobalSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeDeptIdx, setActiveDeptIdx] = useState(0);
  const [isHandoff, setIsHandoff] = useState(false);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  const activeDept = FEATURED_DEPARTMENTS[activeDeptIdx] ?? FEATURED_DEPARTMENTS[0]!;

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

  const triggerDeptHandoff = (nextIdx: number) => {
    if (nextIdx === activeDeptIdx) return;
    setIsHandoff(true);
    window.setTimeout(() => {
      setActiveDeptIdx(nextIdx);
      setIsHandoff(false);
    }, 200);
  };

  useEffect(() => {
    if (!inView || paused) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setTimeout(() => {
      triggerDeptHandoff((activeDeptIdx + 1) % FEATURED_DEPARTMENTS.length);
    }, 4400);

    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeDeptIdx, inView, paused]);

  return (
    <>
      {/* 1. VIRTUAL FACTORY WALKTHROUGH & GLOBAL EXPORT CORRIDORS */}
      <section
        id="factory"
        ref={sectionRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="border-b hairline-light bg-bone py-28 text-ink lg:py-36"
      >
        <div className="mx-auto max-w-[1360px] px-6 lg:px-12">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cerulean">
                  Factory Walkthrough
                </p>
                <h2 className="mt-2 font-display text-4xl font-normal leading-tight sm:text-5xl">
                  Inside our <span className="italic text-cerulean">Noida &amp; Ludhiana</span>{' '}
                  floors.
                </h2>
              </div>
              <a
                href="#start"
                className="inline-flex items-center gap-2 self-start rounded-full border border-cerulean/35 bg-paper px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-cerulean transition-colors hover:bg-cerulean hover:text-white lg:self-auto"
              >
                Schedule Factory Visit <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </ScrollReveal>

          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {FEATURED_DEPARTMENTS.map((dept, i) => {
                const active = i === activeDeptIdx;
                return (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => triggerDeptHandoff(i)}
                    className={`relative flex items-center justify-between overflow-hidden rounded-xl border px-5 py-4 text-left transition-colors ${
                      active
                        ? 'border-cerulean bg-paper text-ink'
                        : 'hairline-light bg-sand/65 text-ash hover:border-cerulean/50 hover:bg-paper hover:text-ink'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`font-mono text-xs font-semibold ${
                          active ? 'text-cerulean' : 'text-ash'
                        }`}
                      >
                        0{dept.id}
                      </span>
                      <span className="text-sm font-semibold">{dept.name}</span>
                    </div>
                    <span className="hidden text-xs text-ash sm:inline">
                      {dept.hub}
                    </span>

                    {active && inView && !paused && !isHandoff && (
                      <span
                        key={`dept-progress-${activeDeptIdx}`}
                        aria-hidden="true"
                        className="animate-handoff-bar absolute inset-x-0 bottom-0 h-0.5 bg-coral"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="overflow-hidden rounded-2xl border hairline-light bg-paper lg:col-span-7">
              {isHandoff ? (
                <div aria-busy="true">
                  <div className="skeleton-shimmer h-80 w-full sm:h-[26rem]" />
                  <div className="p-6">
                    <div className="skeleton-shimmer h-4 w-3/4 rounded-md" />
                  </div>
                </div>
              ) : (
                <>
                  <div className="relative h-80 overflow-hidden bg-sand sm:h-[26rem]">
                    <img
                      src={activeDept.image}
                      alt={activeDept.name}
                      className="h-full w-full object-cover object-top"
                    />
                    <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border hairline-light bg-paper/95 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
                      <Building2 className="h-3.5 w-3.5 text-cerulean" />
                      {activeDept.hub}
                    </div>
                    <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 border-t hairline-light bg-paper/95 px-6 py-4 backdrop-blur-xs">
                      <div>
                        <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cerulean">
                          Department 0{activeDept.id}
                        </div>
                        <h3 className="mt-0.5 font-display text-2xl font-medium text-ink sm:text-3xl">
                          {activeDept.name}
                        </h3>
                      </div>
                      <span className="rounded-full bg-coral/25 px-3.5 py-1.5 text-xs font-semibold text-ink">
                        {activeDept.kpi}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-sm leading-relaxed text-ash">
                      {activeDept.description}
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Global Export Corridors */}
          <ScrollReveal delayMs={100}>
            <div className="mt-24 border-t hairline-light pt-16">
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cerulean">
                    <Globe2 className="h-4 w-4" /> Global Export Logistics
                  </p>
                  <h3 className="mt-3 font-display text-4xl font-normal leading-tight text-ink">
                    Shipping across <span className="italic text-cerulean">5 continents</span>{' '}
                    from Indian sea &amp; air hubs.
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-ash">
                    Consolidated and full-container shipments from Nhava Sheva (JNPT),
                    Mundra Sea Port, and New Delhi IGI Air Cargo with full export
                    documentation handled in-house.
                  </p>

                  <div className="mt-6 space-y-2.5 text-xs text-ash">
                    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-cerulean">
                      <Ship className="h-4 w-4" />
                      Included Documentation
                    </div>
                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      {[
                        'Bill of Lading / AWB',
                        'Certificate of Origin',
                        'Commercial Invoice',
                        'GOTS Transaction Certs',
                      ].map((doc) => (
                        <div key={doc} className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-cerulean" />
                          <span>{doc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="overflow-hidden rounded-2xl border hairline-light bg-paper lg:col-span-7">
                  <div className="border-b hairline-light bg-cerulean px-6 py-3.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
                    Primary Export Corridors &amp; Transit Times
                  </div>
                  <div className="divide-y hairline-light">
                    {EXPORT_LOGISTICS_CORRIDORS.map((corridor) => (
                      <div
                        key={corridor.region}
                        className="grid grid-cols-1 gap-2 px-6 py-4 sm:grid-cols-12 sm:items-center"
                      >
                        <div className="font-display text-xl font-medium text-ink sm:col-span-3">
                          {corridor.region}
                        </div>
                        <div className="text-xs text-ash sm:col-span-4">
                          {corridor.ports}
                        </div>
                        <div className="text-xs font-semibold text-cerulean sm:col-span-2">
                          {corridor.terms}
                        </div>
                        <div className="text-xs text-ink sm:col-span-3 sm:text-right">
                          {corridor.transit}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. VERIFIED CLIENT TESTIMONIALS */}
      <section className="border-b hairline-light bg-paper py-28 text-ink lg:py-36">
        <div className="mx-auto max-w-[1360px] px-6 lg:px-12">
          <ScrollReveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cerulean">
              Client Testimonials
            </p>
            <h2 className="mt-2 font-display text-4xl font-normal sm:text-5xl">
              What clothing brands{' '}
              <span className="italic text-cerulean">say about us</span>.
            </h2>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border hairline-light bg-bone p-8 transition-colors hover:border-cerulean"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <Quote className="h-5 w-5 text-coral" />
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ash">
                        {item.programme}
                      </span>
                    </div>
                    <p className="mt-5 font-display text-xl italic leading-relaxed text-ink">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <footer className="mt-6 border-t hairline-light pt-4">
                    <div className="text-sm font-semibold text-ink">
                      {item.author}
                    </div>
                    <div className="text-xs text-ash">
                      {item.role}, {item.brand}
                    </div>
                    <div className="mt-2.5 inline-block rounded-full border border-cerulean/25 bg-paper px-3 py-1 text-[10px] font-semibold text-cerulean">
                      {item.metric}
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
