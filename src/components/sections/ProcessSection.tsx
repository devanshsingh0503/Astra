'use client';

import { Check } from 'lucide-react';
import { QualityConveyorStage } from '@/components/ui/QualityConveyorStage';
import {
  FAST_TRACK_PHASES,
  QUALITY_CHECKPOINTS,
} from '@/data/manufacturer';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="atelier-glow-coral bg-paper py-10 text-ink sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-12">
        {/* 1. Clean 3-Phase Production Workflow */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          {FAST_TRACK_PHASES.map((phase) => (
            <div
              key={phase.phase}
              className="atelier-card relative flex flex-col justify-between overflow-hidden rounded-3xl border border-cerulean/15 bg-bone p-6 sm:p-7"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cerulean via-coral to-cerulean"
              />
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-cerulean">
                    {phase.phase}
                  </span>
                  <span className="rounded-full bg-coral-wash px-3 py-0.5 text-[10.5px] font-semibold text-ink">
                    {phase.tat}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-2xl font-medium text-ink sm:text-3xl">
                  {phase.title}
                </h2>

                <ul className="mt-5 space-y-2.5 border-t hairline-light pt-4">
                  {phase.checklist.slice(0, 2).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-ink"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-cerulean/12 text-cerulean">
                        <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* 2. Interactive Conveyor Belt & Quality Stage */}
        <div id="quality" className="mt-14 border-t hairline-light pt-12">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-cerulean">
                Quality Assurance · AQL 2.5
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-normal sm:text-4xl">
                Six-gate inspection{' '}
                <span className="italic text-cerulean">conveyor</span>.
              </h2>
            </div>
            <span className="text-xs font-medium text-ash">
              &lt;0.4% Defect Rate · 98.4% On-Time Dispatch
            </span>
          </div>

          <QualityConveyorStage checkpoints={QUALITY_CHECKPOINTS} />
        </div>
      </div>
    </section>
  );
}
