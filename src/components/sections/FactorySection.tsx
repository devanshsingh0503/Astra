'use client';

import {
  ArrowRight,
  Building2,
  Quote,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { MagneticAction } from '@/components/ui/MagneticAction';
import {
  FACTORY_DEPARTMENTS,
  TESTIMONIALS,
} from '@/data/manufacturer';

const CURATED_DEPARTMENTS = FACTORY_DEPARTMENTS.slice(0, 6);

export function FactorySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeDeptIdx, setActiveDeptIdx] = useState(0);
  const [isHandoff, setIsHandoff] = useState(false);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  const activeDept = CURATED_DEPARTMENTS[activeDeptIdx] ?? CURATED_DEPARTMENTS[0]!;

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
      triggerDeptHandoff((activeDeptIdx + 1) % CURATED_DEPARTMENTS.length);
    }, 4400);

    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeDeptIdx, inView, paused]);

  return (
    <>
      {/* 1. VIRTUAL FACTORY WALKTHROUGH */}
      <section
        id="factory"
        ref={sectionRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="atelier-weave border-b hairline-light bg-bone py-10 text-ink sm:py-14 lg:py-16"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-2.5 lg:col-span-5 lg:grid-cols-1">
              {CURATED_DEPARTMENTS.map((dept, i) => {
                const active = i === activeDeptIdx;
                return (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => triggerDeptHandoff(i)}
                    className={`relative flex items-center gap-3 overflow-hidden rounded-2xl border px-3.5 py-3 text-left transition-all duration-300 sm:px-5 sm:py-3.5 ${
                      active
                        ? 'atelier-card border-cerulean bg-paper text-ink'
                        : 'hairline-light bg-sand/75 text-ash hover:border-cerulean/50 hover:bg-paper hover:text-ink'
                    }`}
                  >
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[10.5px] font-semibold ${
                        active ? 'bg-cerulean text-white' : 'bg-paper text-ash'
                      }`}
                    >
                      0{dept.id}
                    </span>
                    <span className="line-clamp-2 text-xs font-semibold sm:line-clamp-1 sm:text-sm">
                      {dept.name}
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

            <div className="atelier-card flex flex-col justify-between overflow-hidden rounded-3xl border border-cerulean/18 bg-paper lg:col-span-7">
              {isHandoff ? (
                <div aria-busy="true">
                  <div className="skeleton-shimmer h-64 w-full sm:h-80 lg:h-[25rem]" />
                  <div className="p-6">
                    <div className="skeleton-shimmer h-4 w-3/4 rounded-md" />
                  </div>
                </div>
              ) : (
                <>
                  <div className="relative h-64 overflow-hidden bg-sand sm:h-80 lg:h-[25rem]">
                    <img
                      src={activeDept.image}
                      alt={activeDept.name}
                      className="h-full w-full object-cover object-top"
                    />
                    <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/60 bg-paper/95 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink shadow-xs">
                      <Building2 className="h-3.5 w-3.5 text-cerulean" />
                      {activeDept.hub}
                    </div>
                    <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 border-t border-white/15 bg-[#173F62]/90 px-6 py-4 text-paper backdrop-blur-md">
                      <h2 className="font-display text-2xl font-medium text-paper sm:text-3xl">
                        {activeDept.name}
                      </h2>
                      <span className="rounded-full bg-coral px-3.5 py-1 text-xs font-semibold text-ink">
                        {activeDept.kpi}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-4 p-6">
                    <p className="max-w-lg text-sm leading-relaxed text-ash">
                      {activeDept.description}
                    </p>
                    <MagneticAction
                      href="/start"
                      className="inline-flex items-center gap-2 rounded-full bg-cerulean px-5 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-cerulean-deep"
                    >
                      Schedule Visit <ArrowRight className="h-3.5 w-3.5" />
                    </MagneticAction>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. CLIENT REVIEWS */}
      <section className="atelier-glow-coral bg-paper py-12 text-ink sm:py-16">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-12">
          <div>
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-cerulean">
              Client Reviews
            </span>
            <h2 className="mt-1.5 font-display text-3xl font-normal sm:text-4xl">
              What apparel brands{' '}
              <span className="italic text-cerulean">say about us</span>.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="atelier-card flex flex-col justify-between rounded-3xl border border-cerulean/15 bg-bone p-6"
              >
                <div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-coral-wash text-coral-deep">
                    <Quote className="h-4 w-4" />
                  </span>
                  <p className="mt-4 font-display text-lg italic leading-relaxed text-ink sm:text-xl">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <footer className="mt-5 border-t hairline-light pt-4">
                  <div className="text-sm font-semibold text-ink">
                    {item.author}
                  </div>
                  <div className="text-xs text-ash">
                    {item.role}, {item.brand}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
