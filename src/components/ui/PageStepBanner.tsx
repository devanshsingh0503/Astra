import Link from 'next/link';
import { ArrowLeft, ArrowRight, Upload } from 'lucide-react';
import { MagneticAction } from '@/components/ui/MagneticAction';

interface PageStepTarget {
  readonly label: string;
  readonly href: string;
  readonly tag: string;
}

interface PageStepBannerProps {
  readonly prev?: PageStepTarget;
  readonly next?: PageStepTarget;
  readonly showQuoteCta?: boolean;
}

export function PageStepBanner({
  prev,
  next,
  showQuoteCta = true,
}: PageStepBannerProps) {
  return (
    <section className="border-t hairline-light bg-paper py-10 text-ink sm:py-12">
      <div className="mx-auto flex max-w-[1360px] flex-col items-stretch justify-between gap-4 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-12">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {prev && (
            <Link
              href={prev.href}
              className="group inline-flex items-center justify-between gap-3 rounded-2xl border hairline-light bg-bone px-4 py-3 transition-colors hover:border-cerulean/50 hover:bg-white sm:justify-start"
            >
              <ArrowLeft className="h-4 w-4 text-ash transition-transform group-hover:-translate-x-0.5 group-hover:text-cerulean" />
              <div className="text-left">
                <div className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-ash">
                  Previous · {prev.tag}
                </div>
                <div className="text-xs font-semibold text-ink group-hover:text-cerulean">
                  {prev.label}
                </div>
              </div>
            </Link>
          )}

          {next && (
            <Link
              href={next.href}
              className="group inline-flex items-center justify-between gap-3 rounded-2xl border border-cerulean/25 bg-bone px-4 py-3 transition-colors hover:border-cerulean hover:bg-white sm:justify-start"
            >
              <div className="text-left">
                <div className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-cerulean">
                  Next · {next.tag}
                </div>
                <div className="text-xs font-semibold text-ink group-hover:text-cerulean">
                  {next.label}
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-cerulean transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>

        {showQuoteCta && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-cerulean/18 bg-bone px-5 py-3.5 lg:justify-end">
            <div className="text-xs text-ash">
              <strong className="font-semibold text-ink">Have a tech pack ready?</strong>{' '}
              24h FOB costing under mutual NDA.
            </div>
            <MagneticAction
              href="/start"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#226192] to-[#173F62] px-5 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.15em] text-white transition-all hover:from-[#EF8557] hover:to-[#C9582A]"
            >
              <Upload className="h-3.5 w-3.5" />
              Start Collection
            </MagneticAction>
          </div>
        )}
      </div>
    </section>
  );
}
