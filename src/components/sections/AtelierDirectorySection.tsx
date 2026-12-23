import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const ROUTE_PORTALS = [
  {
    num: '02',
    title: 'Capabilities',
    href: '/capabilities',
    summary: 'Garment lines, MOQs & pillars.',
    image: '/images/hero-craft.avif',
    alt: 'Pattern drafting studio',
  },
  {
    num: '03',
    title: 'Fabric Finishes',
    href: '/finishes',
    summary: 'Performance & enzyme washes.',
    image: '/images/atelier-washing.avif',
    alt: 'Garment wet processing',
  },
  {
    num: '04',
    title: 'Process & QC',
    href: '/process',
    summary: 'Sampling to AQL 2.5 gates.',
    image: '/images/quality-lab.avif',
    alt: 'Quality inspection laboratory',
  },
  {
    num: '05',
    title: 'Factory Tour',
    href: '/factory',
    summary: 'Departments & client reviews.',
    image: '/images/factory-tour.avif',
    alt: 'Apparel production floor',
  },
] as const;

export function AtelierDirectorySection() {
  return (
    <section className="atelier-weave bg-bone py-14 text-ink sm:py-16 lg:py-18">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-12">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cerulean">
            Explore Studio
          </span>
          <h2 className="mt-2 font-display text-3xl font-normal leading-tight sm:text-4xl">
            Built for modern{' '}
            <span className="italic text-cerulean">apparel labels</span>.
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ROUTE_PORTALS.map((portal) => (
            <Link
              key={portal.href}
              href={portal.href}
              className="atelier-card group flex flex-col justify-between overflow-hidden rounded-3xl border border-cerulean/15 bg-paper transition-all duration-300 hover:-translate-y-1 hover:border-cerulean"
            >
              <div>
                <div className="h-44 overflow-hidden bg-stone">
                  <img
                    src={portal.image}
                    alt={portal.alt}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    decoding="async"
                  />
                </div>

                <div className="p-5">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-coral-deep">
                    {portal.num}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-medium text-ink transition-colors group-hover:text-cerulean">
                    {portal.title}
                  </h3>
                  <p className="mt-1 text-xs text-ash sm:text-[13px]">
                    {portal.summary}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t hairline-light px-5 py-3 text-[10.5px] font-semibold uppercase tracking-[0.15em] text-cerulean">
                <span>Explore</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
