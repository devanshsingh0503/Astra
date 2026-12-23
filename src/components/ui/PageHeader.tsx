import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface PageHeaderProps {
  readonly index: string;
  readonly section: string;
  readonly title: string;
  readonly accentWord: string;
  readonly description: string;
  readonly ctaLabel?: string;
  readonly ctaHref?: string;
}

export function PageHeader({
  index,
  section,
  title,
  accentWord,
  description,
  ctaLabel,
  ctaHref,
}: PageHeaderProps) {
  return (
    <section className="atelier-weave border-b hairline-light bg-bone pb-8 pt-26 text-ink sm:pb-9 sm:pt-30">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-12">
        <div className="flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.18em]">
          <Link href="/" className="text-ash transition-colors hover:text-cerulean">
            Studio
          </Link>
          <span className="text-ink/25">/</span>
          <span className="font-mono text-cerulean">{index}</span>
          <span className="text-ash">{section}</span>
        </div>

        <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <h1 className="font-display text-4xl font-light leading-[1.04] tracking-[-0.02em] text-ink sm:text-5xl">
              {title}{' '}
              <span className="italic text-cerulean">{accentWord}</span>
              <span className="text-coral">.</span>
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-ash">
              {description}
            </p>
          </div>

          {ctaLabel && ctaHref && (
            <Link
              href={ctaHref}
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-cerulean/25 bg-paper px-5 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.15em] text-cerulean transition-colors hover:border-cerulean hover:bg-cerulean hover:text-white lg:self-auto"
            >
              {ctaLabel}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
