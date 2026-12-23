'use client';

import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import {
  ANIMATED_COUNTERS,
  CLIENT_LOGOS,
} from '@/data/manufacturer';

export function TrustAndGlanceSection() {
  const marqueeLogos = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section
      className="relative overflow-hidden border-b border-cerulean-deep bg-gradient-to-br from-[#173F62] via-[#1C4D77] to-[#226192] py-12 text-bone sm:py-16"
      style={{
        backgroundImage:
          'repeating-linear-gradient(-45deg, rgba(255,255,255,0.028) 0px, rgba(255,255,255,0.028) 1px, transparent 1px, transparent 12px), linear-gradient(135deg, #173F62 0%, #1C4D77 52%, #226192 100%)',
      }}
    >
      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-12">
        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F6B292]">
          Trusted Worldwide
        </span>
        <h2 className="mt-2 font-display text-3xl font-normal text-paper sm:text-4xl">
          Supplying global brands &amp;{' '}
          <span className="italic text-[#F6B292]">independent labels</span>.
        </h2>
      </div>

      {/* Partner Marquee */}
      <div className="relative mx-auto mt-8 max-w-[1440px] px-3 sm:px-6 lg:px-10">
        <div className="atelier-card-dark overflow-hidden rounded-2xl border border-white/20 bg-paper/95 py-4 text-ink sm:rounded-3xl sm:py-5">
          <div className="animate-marquee items-center gap-10 px-4 sm:gap-14 sm:px-6">
            {marqueeLogos.map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="flex shrink-0 items-center gap-3.5 sm:gap-4"
              >
                {item.logo ? (
                  <div className="flex h-11 w-24 items-center justify-center rounded-xl border hairline-light bg-white px-2.5 py-1.5 shadow-xs sm:h-12 sm:w-28 sm:px-3">
                    <img
                      src={item.logo}
                      alt={item.name}
                      className="max-h-8 w-auto object-contain sm:max-h-9"
                      decoding="async"
                    />
                  </div>
                ) : null}
                <div className="hidden sm:block">
                  <div className="text-xs font-semibold text-ink">{item.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4 Clean Counters */}
      <ScrollReveal>
        <div className="relative mx-auto mt-10 max-w-[1360px] px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {ANIMATED_COUNTERS.slice(0, 4).map((counter) => (
              <div key={counter.id} className="border-l border-white/15 pl-4 sm:pl-5">
                <div className="font-display text-3xl font-medium text-[#F6B292] sm:text-4xl">
                  <AnimatedCounter
                    target={counter.target}
                    prefix={counter.prefix}
                    suffix={counter.suffix}
                    decimals={counter.decimals}
                  />
                </div>
                <div className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-paper/90">
                  {counter.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
