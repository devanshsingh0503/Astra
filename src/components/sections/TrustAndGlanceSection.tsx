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
    <section className="border-b hairline-light bg-paper py-24 text-ink lg:py-32">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cerulean">
              Trusted Worldwide
            </p>
            <h2 className="mt-3 font-display text-4xl font-normal text-ink sm:text-5xl">
              Supplying global sportswear, retail chains &amp;{' '}
              <span className="italic text-cerulean">independent labels</span>.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ash">
            Bulk manufacturing across North America, Europe, UK, Middle East, and
            South Africa.
          </p>
        </div>
      </div>

      {/* Airy Logo Marquee */}
      <div className="relative mt-12 overflow-hidden border-y hairline-light bg-bone py-7">
        <div className="animate-marquee items-center gap-14 px-6">
          {marqueeLogos.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="flex shrink-0 items-center gap-4"
            >
              {item.logo ? (
                <div className="flex h-12 w-28 items-center justify-center rounded-xl bg-white px-3 py-1.5">
                  <img
                    src={item.logo}
                    alt={item.name}
                    className="max-h-9 w-auto object-contain"
                    decoding="async"
                  />
                </div>
              ) : null}
              <div className="hidden sm:block">
                <div className="text-xs font-semibold text-ink">{item.name}</div>
                <div className="text-[10px] uppercase tracking-[0.12em] text-ash">
                  {item.region}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Open 4-Column Key Metrics (replaces redundant 10-card box grid + 5-card bar) */}
      <ScrollReveal>
        <div className="mx-auto mt-16 max-w-[1360px] px-6 lg:px-12">
        <div className="grid grid-cols-2 gap-10 border-b hairline-light pb-14 lg:grid-cols-4">
          {ANIMATED_COUNTERS.slice(0, 4).map((counter) => (
            <div key={counter.id}>
              <div className="font-display text-4xl font-medium text-cerulean sm:text-5xl">
                <AnimatedCounter
                  target={counter.target}
                  prefix={counter.prefix}
                  suffix={counter.suffix}
                  decimals={counter.decimals}
                />
              </div>
              <div className="mt-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                {counter.label}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-ash">
                {counter.sub}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ash">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cerulean">
            Retail &amp; Brand Accounts:
          </span>
          {GLOBAL_RETAIL_PARTNERS.slice(0, 6).map((partner) => (
            <span key={partner.name}>
              <strong className="font-medium text-ink">{partner.name}</strong>{' '}
              ({partner.country})
            </span>
          ))}
        </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
