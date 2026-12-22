'use client';

import { ArrowUpRight, Layers, Package, X } from 'lucide-react';
import { useState } from 'react';
import { PRODUCT_CATEGORIES, type ProductCategory } from '@/data/manufacturer';

type DivisionFilter = 'All' | ProductCategory['division'];
const DIVISIONS: readonly DivisionFilter[] = [
  'All',
  'Performance & Knit',
  'Woven Atelier',
  'Outerwear & Uniform',
];

interface LookbookSectionProps {
  readonly onSelectQuoteCategory: (categoryName: string) => void;
}

export function LookbookSection({ onSelectQuoteCategory }: LookbookSectionProps) {
  const [division, setDivision] = useState<DivisionFilter>('All');
  const [activeSpec, setActiveSpec] = useState<ProductCategory | null>(null);

  const items =
    division === 'All'
      ? PRODUCT_CATEGORIES
      : PRODUCT_CATEGORIES.filter((c) => c.division === division);

  const handleRequestCategory = (catName: string) => {
    onSelectQuoteCategory(catName);
    setActiveSpec(null);
    document.getElementById('start')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="lookbook" className="border-b hairline-light bg-bone py-24 text-ink">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cerulean">
              Product Lookbook &amp; Programme Specs
            </p>
            <h2 className="mt-2 font-display text-4xl font-normal leading-tight sm:text-5xl">
              Eight manufacturing programmes.{' '}
              <span className="italic text-cerulean">One quality standard</span>.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {DIVISIONS.map((div) => {
              const active = division === div;
              return (
                <button
                  key={div}
                  type="button"
                  onClick={() => setDivision(div)}
                  className={`border px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? 'border-cerulean bg-cerulean text-white'
                      : 'hairline-light bg-paper text-ink/75 hover:border-cerulean hover:text-ink'
                  }`}
                >
                  {div}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((cat) => (
            <div
              key={cat.slug}
              className="group flex flex-col justify-between overflow-hidden border hairline-light bg-paper transition-all duration-300 hover:border-cerulean"
            >
              <div>
                <div className="relative h-72 overflow-hidden bg-sand">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    decoding="async"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-paper/95 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink backdrop-blur-xs">
                    <span>{cat.programme}</span>
                    <span className="text-cerulean">{cat.gsmRange}</span>
                  </div>
                </div>

                <div className="p-5">
                  <div className="text-[10px] font-medium uppercase tracking-[0.14em] text-ash">
                    {cat.division}
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-medium text-ink">
                    {cat.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ash">
                    {cat.description}
                  </p>
                </div>
              </div>

              <div className="border-t hairline-light px-5 py-4">
                <div className="flex items-center justify-between text-[11px] font-medium text-ink/85">
                  <span>MOQ · {cat.moq}</span>
                  <span className="font-semibold text-cerulean">Cap · {cat.capacity}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveSpec(cat)}
                  className="mt-3 flex w-full items-center justify-center gap-2 border hairline-light bg-bone py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:border-cerulean hover:bg-cerulean hover:text-white"
                >
                  Inspect Fabric &amp; Specs
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {activeSpec && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lookbook-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-sm"
          onClick={() => setActiveSpec(null)}
        >
          <div
            className="relative grid max-h-[90vh] w-full max-w-3xl grid-cols-1 overflow-y-auto border border-cerulean/40 bg-bone text-ink shadow-2xl md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close specification dialog"
              onClick={() => setActiveSpec(null)}
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center border border-ink/20 bg-paper text-ink hover:bg-cerulean hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="md:col-span-5">
              <img
                src={activeSpec.image}
                alt={activeSpec.name}
                className="h-64 w-full object-cover object-top md:h-full"
              />
            </div>

            <div className="flex flex-col justify-between p-6 md:col-span-7 md:p-8">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cerulean">
                  {activeSpec.division} · {activeSpec.programme}
                </span>
                <h3
                  id="lookbook-modal-title"
                  className="mt-2 font-display text-3xl font-medium text-ink"
                >
                  {activeSpec.name}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-ash sm:text-sm">
                  {activeSpec.description}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3 border-y hairline-light py-4 text-xs">
                  <div>
                    <span className="block text-[10px] uppercase text-ash">MOQ</span>
                    <span className="font-semibold text-ink">{activeSpec.moq}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase text-ash">
                      Monthly Capacity
                    </span>
                    <span className="font-semibold text-ink">{activeSpec.capacity}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase text-ash">
                      GSM Window
                    </span>
                    <span className="font-semibold text-ink">{activeSpec.gsmRange}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase text-ash">
                      Bulk Lead Time
                    </span>
                    <span className="font-semibold text-ink">{activeSpec.leadTime}</span>
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  <div>
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
                      <Layers className="h-3.5 w-3.5 text-cerulean" />
                      Recommended Substrates
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {activeSpec.fabrics.map((fab) => (
                        <span
                          key={fab}
                          className="border hairline-light bg-paper px-2.5 py-1 text-[11px]"
                        >
                          {fab}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
                      <Package className="h-3.5 w-3.5 text-cerulean" />
                      Available Treatments &amp; Finishes
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {activeSpec.finishes.map((fin) => (
                        <span
                          key={fin}
                          className="border border-coral/50 bg-coral/20 px-2.5 py-1 text-[11px] font-medium text-ink"
                        >
                          {fin}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleRequestCategory(activeSpec.name)}
                className="mt-8 flex w-full items-center justify-center gap-2 bg-cerulean py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-cerulean-deep"
              >
                Load Into Quote &amp; Tech Pack Form
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
