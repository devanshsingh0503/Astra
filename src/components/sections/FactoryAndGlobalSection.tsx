'use client';

import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Globe2,
  Quote,
  Ship,
  X,
} from 'lucide-react';
import { useState } from 'react';
import {
  EXPORT_LOGISTICS_CORRIDORS,
  FACTORY_DEPARTMENTS,
  INDUSTRY_INSIGHTS,
  TESTIMONIALS,
  type InsightArticle,
} from '@/data/manufacturer';

export function FactoryAndGlobalSection() {
  const [activeDeptIdx, setActiveDeptIdx] = useState(0);
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(null);

  const activeDept = FACTORY_DEPARTMENTS[activeDeptIdx] ?? FACTORY_DEPARTMENTS[0]!;

  return (
    <>
      {/* 1. INTERACTIVE 9-DEPARTMENT FACTORY WALKTHROUGH */}
      <section
        id="factory"
        className="border-b hairline-light bg-bone py-24 text-ink"
      >
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cerulean">
                Factory Walkthrough
              </p>
              <h2 className="mt-2 font-display text-4xl font-normal leading-tight sm:text-5xl">
                Nine departments across{' '}
                <span className="italic text-cerulean">Noida &amp; Ludhiana</span>.
              </h2>
            </div>
            <a
              href="#start"
              className="inline-flex items-center gap-2 self-start border border-cerulean/35 bg-paper px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-cerulean transition-colors hover:bg-cerulean hover:text-white lg:self-auto"
            >
              Schedule Factory Visit <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
              {FACTORY_DEPARTMENTS.map((dept, i) => {
                const active = i === activeDeptIdx;
                return (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => setActiveDeptIdx(i)}
                    className={`flex items-center justify-between border px-4 py-3 text-left transition-colors ${
                      active
                        ? 'border-cerulean bg-paper text-ink'
                        : 'hairline-light bg-sand/70 text-ash hover:border-cerulean/50 hover:bg-paper hover:text-ink'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono text-xs font-semibold ${
                          active ? 'text-cerulean' : 'text-ash'
                        }`}
                      >
                        0{dept.id}
                      </span>
                      <span className="text-xs font-semibold sm:text-sm">
                        {dept.name}
                      </span>
                    </div>
                    <span className="hidden text-[11px] text-ash sm:inline">
                      {dept.hub}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="overflow-hidden border hairline-light bg-paper lg:col-span-7">
              <div className="relative h-72 overflow-hidden bg-sand sm:h-96">
                <img
                  src={activeDept.image}
                  alt={activeDept.name}
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute left-4 top-4 flex items-center gap-2 border hairline-light bg-paper/95 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
                  <Building2 className="h-3.5 w-3.5 text-cerulean" />
                  {activeDept.hub}
                </div>
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 border-t hairline-light bg-paper/95 px-6 py-4 backdrop-blur-xs">
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cerulean">
                      Department 0{activeDept.id} of 09
                    </div>
                    <h3 className="mt-0.5 font-display text-2xl font-medium text-ink sm:text-3xl">
                      {activeDept.name}
                    </h3>
                  </div>
                  <span className="bg-coral/25 px-3 py-1.5 text-xs font-semibold text-ink">
                    {activeDept.kpi}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm leading-relaxed text-ash">
                  {activeDept.description}
                </p>
              </div>
            </div>
          </div>

          {/* 2. GLOBAL EXPORT CORRIDORS & DOCUMENTATION */}
          <div className="mt-20 border-t hairline-light pt-16">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-cerulean">
                  <Globe2 className="h-4 w-4" /> Global Export Logistics
                </p>
                <h3 className="mt-3 font-display text-4xl font-normal leading-tight text-ink">
                  Shipping across <span className="italic text-cerulean">5 continents</span>{' '}
                  from Indian sea &amp; air hubs.
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-ash">
                  Regular consolidated and full-container shipments departing from
                  Nhava Sheva (JNPT), Mundra Sea Port, and New Delhi IGI Air Cargo.
                  Our export desk prepares all documentation in-house.
                </p>

                <div className="mt-6 border hairline-light bg-paper p-5">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-cerulean">
                    <Ship className="h-4 w-4" />
                    Export Documentation Included
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs text-ash">
                    {[
                      'Bill of Lading / Air Waybill',
                      'Certificate of Origin (CoO)',
                      'Commercial Invoice & Packing List',
                      'GOTS Scope & Transaction Certs',
                    ].map((doc) => (
                      <div key={doc} className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-cerulean" />
                        <span>{doc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border hairline-light bg-paper lg:col-span-7">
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
        </div>
      </section>

      {/* 2. BRAND FOUNDER TESTIMONIALS + INDUSTRY INSIGHTS */}
      <section className="border-b hairline-light bg-paper py-24 text-ink">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cerulean">
              Client Testimonials
            </p>
            <h2 className="mt-2 font-display text-4xl font-normal sm:text-5xl">
              What clothing brands{' '}
              <span className="italic text-cerulean">say about us</span>.
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.id}
                  className="flex flex-col justify-between border hairline-light bg-bone p-7 transition-colors hover:border-cerulean"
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
                    <div className="mt-2 inline-block border border-cerulean/25 bg-paper px-2.5 py-1 text-[10px] font-semibold text-cerulean">
                      {item.metric}
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          <div className="mt-24 border-t hairline-light pt-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cerulean">
                  Industry Insights &amp; Guides
                </p>
                <h3 className="mt-2 font-display text-3xl font-normal sm:text-4xl">
                  Sourcing notes for{' '}
                  <span className="italic text-cerulean">apparel buyers</span>.
                </h3>
              </div>
              <span className="text-xs text-ash">
                Select any guide to read production checklist points
              </span>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {INDUSTRY_INSIGHTS.map((article) => (
                <article
                  key={article.id}
                  onClick={() => setActiveArticle(article)}
                  className="group cursor-pointer overflow-hidden border hairline-light bg-bone transition-colors hover:border-cerulean hover:bg-white"
                >
                  <div className="h-48 overflow-hidden bg-sand">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      decoding="async"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between text-[10px] font-medium text-ash">
                      <span className="font-semibold uppercase tracking-[0.12em] text-cerulean">
                        {article.tag}
                      </span>
                      <span>
                        {article.date} · {article.readTime}
                      </span>
                    </div>
                    <h4 className="mt-2.5 font-display text-2xl font-medium leading-snug text-ink transition-colors group-hover:text-cerulean">
                      {article.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-ash">
                      {article.excerpt}
                    </p>
                    <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-cerulean group-hover:underline">
                      Read Guide <ArrowRight className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="insight-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-sm"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto border border-cerulean/40 bg-bone p-7 text-ink shadow-2xl sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close insight guide"
              onClick={() => setActiveArticle(null)}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-ink/20 bg-paper hover:bg-cerulean hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cerulean">
              {activeArticle.tag} · {activeArticle.readTime}
            </span>
            <h3
              id="insight-modal-title"
              className="mt-3 font-display text-3xl font-medium leading-tight text-ink sm:text-4xl"
            >
              {activeArticle.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-ash">
              {activeArticle.excerpt}
            </p>
            <div className="mt-6 border-t hairline-light pt-5">
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
                Production Checklist
              </div>
              <ul className="mt-3 space-y-3">
                {activeArticle.keyTakeaways.map((tip) => (
                  <li
                    key={tip}
                    className="border-l-3 border-coral bg-paper px-4 py-3 text-xs leading-relaxed text-ink"
                  >
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
