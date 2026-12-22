'use client';

import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import {
  ANIMATED_COUNTERS,
  CLIENT_LOGOS,
  GLANCE_STATS,
  GLOBAL_RETAIL_PARTNERS,
} from '@/data/manufacturer';

export function TrustAndGlanceSection() {
  const marqueeLogos = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <>
      {/* 1. TRUSTED GLOBAL PARTNER MARQUEE */}
      <section className="border-b hairline-light bg-paper py-14 text-ink">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cerulean">
                Trusted Worldwide · Direct Export Partner
              </p>
              <h2 className="mt-2 font-display text-3xl font-normal text-ink sm:text-4xl">
                Supplying global sportswear, retail chains &amp;{' '}
                <span className="italic text-cerulean">independent labels</span>.
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-ash">
              Verified bulk production across North America, Europe, UK, Middle East,
              and South Africa, plus private programmes under strict NDA.
            </p>
          </div>
        </div>

        <div className="relative mt-8 overflow-hidden border-y hairline-light bg-bone py-5">
          <div className="animate-marquee items-center gap-12 px-6">
            {marqueeLogos.map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="flex shrink-0 items-center gap-4"
              >
                {item.logo ? (
                  <div className="flex h-12 w-28 items-center justify-center border hairline-light bg-white px-3 py-1.5">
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

        <div className="mx-auto mt-6 max-w-[1440px] px-5 lg:px-10">
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-ash">
            <span className="mr-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-cerulean">
              Export Accounts:
            </span>
            {GLOBAL_RETAIL_PARTNERS.map((partner) => (
              <span
                key={partner.name}
                className="border hairline-light bg-white px-3 py-1 text-[11px] text-ink"
              >
                {partner.name}{' '}
                <span className="text-ash">· {partner.country}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. 10-SECOND SOURCING SNAPSHOT */}
      <section className="border-b hairline-light bg-bone py-20 text-ink">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cerulean">
                Factory Credentials
              </p>
              <h2 className="mt-2 font-display text-4xl font-normal leading-[1.03] sm:text-5xl">
                Every sourcing answer,{' '}
                <span className="italic text-cerulean">at a glance</span>.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-ash">
              Capacity, minimum order quantities, sampling speed, compliance audits,
              and export geographies unified across our Noida woven atelier and
              Ludhiana knitwear mill.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 border-l border-t hairline-light md:grid-cols-5">
            {GLANCE_STATS.map((stat) => (
              <div
                key={stat.label}
                className={`border-b border-r hairline-light p-6 transition-colors hover:bg-white ${
                  stat.accent ? 'bg-coral/15' : 'bg-paper'
                }`}
              >
                <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ash">
                  {stat.label}
                </div>
                <div className="mt-3 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-2 text-xs leading-snug text-ash">{stat.sub}</div>
              </div>
            ))}
          </div>

          {/* 3. ANIMATED METRIC COUNTERS BAR */}
          <div className="mt-8 grid grid-cols-2 gap-px border border-cerulean/25 bg-cerulean/15 sm:grid-cols-3 lg:grid-cols-5">
            {ANIMATED_COUNTERS.map((counter) => (
              <div key={counter.id} className="bg-paper p-6 text-ink">
                <div className="font-display text-4xl font-medium text-cerulean sm:text-5xl">
                  <AnimatedCounter
                    target={counter.target}
                    prefix={counter.prefix}
                    suffix={counter.suffix}
                    decimals={counter.decimals}
                  />
                </div>
                <div className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                  {counter.label}
                </div>
                <div className="mt-1 text-[11px] leading-snug text-ash">
                  {counter.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
