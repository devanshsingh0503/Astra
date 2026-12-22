'use client';

import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import {
  ANIMATED_COUNTERS,
  CLIENT_LOGOS,
  GLOBAL_RETAIL_PARTNERS,
} from '@/data/manufacturer';

export function TrustAndGlanceSection() {
  const marqueeLogos = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section
      className="relative overflow-hidden border-b border-cerulean-deep bg-gradient-to-br from-[#173F62] via-[#1C4D77] to-[#226192] py-16 text-bone sm:py-24 lg:py-32"
      style={{
        backgroundImage:
          'repeating-linear-gradient(-45deg, rgba(255,255,255,0.028) 0px, rgba(255,255,255,0.028) 1px, transparent 1px, transparent 12px), linear-gradient(135deg, #173F62 0%, #1C4D77 52%, #226192 100%)',
      }}
    >
      {/* Subtle Coral Atelier Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-24 h-96 w-96 rounded-full bg-coral/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-paper/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-coral/40 bg-coral/15 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F6B292]">
              <span className="h-1.5 w-1.5 rounded-full bg-coral" />
              Trusted Worldwide
            </span>
            <h2 className="mt-4 font-display text-3xl font-normal text-paper sm:text-4xl lg:text-5xl">
              Supplying global sportswear, retail chains &amp;{' '}
              <span className="italic text-[#F6B292]">independent labels</span>.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-bone/80">
            Bulk manufacturing across North America, Europe, UK, Middle East, and
            South Africa.
          </p>
        </div>
      </div>

      {/* Luminous Ivory Silk Ribbon Marquee Floating Over Deep Cerulean */}
      <div className="relative mx-auto mt-10 max-w-[1440px] px-3 sm:mt-12 sm:px-6 lg:px-10">
        <div className="atelier-card-dark overflow-hidden rounded-2xl border border-white/20 bg-paper/95 py-4 text-ink sm:rounded-3xl sm:py-6">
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
                  <div className="text-[10px] font-medium uppercase tracking-[0.12em] text-cerulean">
                    {item.region}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Luminous Coral-Gold Key Metrics & Frosted Retail Partner Strip */}
      <ScrollReveal>
        <div className="relative mx-auto mt-10 max-w-[1360px] px-4 sm:mt-16 sm:px-6 lg:px-12">
          <div className="grid grid-cols-2 gap-3.5 border-b border-white/15 pb-10 sm:gap-6 sm:pb-14 lg:grid-cols-4">
            {ANIMATED_COUNTERS.slice(0, 4).map((counter) => (
              <div
                key={counter.id}
                className="rounded-2xl border border-white/12 bg-white/6 p-4 backdrop-blur-xs transition-colors hover:border-coral/45 hover:bg-white/10 sm:p-5"
              >
                <div className="font-display text-3xl font-medium text-[#F6B292] sm:text-4xl lg:text-5xl">
                  <AnimatedCounter
                    target={counter.target}
                    prefix={counter.prefix}
                    suffix={counter.suffix}
                    decimals={counter.decimals}
                  />
                </div>
                <div className="mt-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-paper sm:mt-2.5 sm:text-xs sm:tracking-[0.14em]">
                  {counter.label}
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-bone/75 sm:mt-1.5 sm:text-xs">
                  {counter.sub}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2.5 text-xs text-bone/85">
            <span className="mr-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F6B292]">
              Retail &amp; Brand Accounts:
            </span>
            {GLOBAL_RETAIL_PARTNERS.slice(0, 6).map((partner) => (
              <span
                key={partner.name}
                className="rounded-full border border-white/15 bg-white/8 px-3.5 py-1 text-bone/90 transition-colors hover:border-coral/50"
              >
                <strong className="font-medium text-paper">{partner.name}</strong>{' '}
                <span className="text-bone/70">({partner.country})</span>
              </span>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
