'use client';

import {
  ArrowUpRight,
  Move3d,
  Pause,
  Play,
  RotateCcw,
  Upload,
} from 'lucide-react';
import dynamic from 'next/dynamic';
import { useState } from 'react';
import type { RenderInspectMode } from '@/components/three/JerseyCanvas';
import { MagneticAction } from '@/components/ui/MagneticAction';
import {
  JERSEY_COLORWAYS,
  TEXTILE_FINISH_PRESETS,
} from '@/data/manufacturer';

const JerseyCanvas = dynamic(
  () => import('@/components/three/JerseyCanvas').then((mod) => mod.JerseyCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-ash">
          Preparing 3D Sample…
        </div>
      </div>
    ),
  },
);

const RENDER_MODES: readonly { readonly id: RenderInspectMode; readonly label: string }[] = [
  { id: 'studio', label: 'Studio' },
  { id: 'clay', label: 'Toile' },
  { id: 'wireframe', label: 'Mesh' },
];

export function JerseyShowcaseSection() {
  const [selectedColorway, setSelectedColorway] = useState(JERSEY_COLORWAYS[0]!);
  const selectedFinish = TEXTILE_FINISH_PRESETS[0]!;
  const [renderMode, setRenderMode] = useState<RenderInspectMode>('studio');
  const [autoRotate, setAutoRotate] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);

  return (
    <section
      id="top"
      className="atelier-weave atelier-glow-coral relative border-b hairline-light bg-bone text-ink"
    >
      <div className="mx-auto max-w-[1360px] px-4 pb-10 pt-22 sm:px-6 sm:pb-12 sm:pt-24 lg:px-12 lg:pb-14 lg:pt-24">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
          {/* LEFT / INTERACTIVE 3D STUDIO CYCLORAMA */}
          <div id="jersey-stage" className="lg:col-span-7">
            <div className="atelier-card relative flex h-[48vh] min-h-[340px] flex-col overflow-hidden rounded-3xl border border-cerulean/18 bg-[radial-gradient(circle_at_48%_36%,#FFFDF9_0%,#F2EDE4_56%,#E0D8C9_100%)] p-3.5 sm:h-[54vh] sm:min-h-[420px] sm:p-5 lg:h-[calc(100dvh-7.75rem)] lg:max-h-[680px] lg:min-h-[540px] lg:p-6">
              {/* Top Stage Controls */}
              <div className="relative z-10 flex shrink-0 flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cerulean">
                    3D Sample
                  </span>
                  <span className="hidden text-[11px] text-ash sm:inline">
                    {selectedColorway.pantone}
                  </span>
                </div>

                <div className="flex items-center gap-1 rounded-full border border-cerulean/15 bg-paper/95 p-1 shadow-xs">
                  {RENDER_MODES.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setRenderMode(m.id)}
                      className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                        renderMode === m.id
                          ? 'bg-cerulean text-white'
                          : 'text-ash hover:text-ink'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    title={autoRotate ? 'Pause spin' : 'Resume spin'}
                    aria-label={autoRotate ? 'Pause spin' : 'Resume spin'}
                    onClick={() => setAutoRotate((prev) => !prev)}
                    className="ml-1 rounded-full border-l hairline-light pl-2 pr-1.5 text-ash transition-colors hover:text-cerulean"
                  >
                    {autoRotate ? (
                      <Pause className="h-3.5 w-3.5" />
                    ) : (
                      <Play className="h-3.5 w-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    title="Reset camera rotation"
                    aria-label="Reset camera rotation"
                    onClick={() => setResetSignal((s) => s + 1)}
                    className="rounded-full pr-2 text-ash transition-colors hover:text-cerulean"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* 3D Canvas Container */}
              <div className="relative z-10 my-1 min-h-0 flex-1 overflow-hidden">
                <JerseyCanvas
                  colorway={selectedColorway}
                  finish={selectedFinish}
                  renderMode={renderMode}
                  autoRotate={autoRotate}
                  resetSignal={resetSignal}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-1/2 h-4 w-48 -translate-x-1/2 rounded-full bg-ink/10 blur-md"
                />
              </div>

              {/* Bottom Swatch Bar */}
              <div className="relative z-10 flex shrink-0 flex-col gap-2 rounded-2xl border hairline-light bg-paper/90 px-3.5 py-2.5 backdrop-blur-xs sm:flex-row sm:items-center sm:justify-between sm:px-4">
                <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ash">
                    Colour:
                  </span>
                  {JERSEY_COLORWAYS.map((c) => {
                    const active = c.id === selectedColorway.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        aria-label={`Select ${c.name} colour`}
                        title={`${c.name} (${c.pantone})`}
                        onClick={() => setSelectedColorway(c)}
                        className={`h-6 w-6 rounded-full border transition-transform sm:h-5 sm:w-5 ${
                          active
                            ? 'scale-120 border-cerulean ring-2 ring-coral'
                            : 'border-ink/25 hover:scale-110'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    );
                  })}
                  <span className="ml-0.5 text-xs font-semibold text-ink">
                    {selectedColorway.name}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-ash">
                  <Move3d className="h-3.5 w-3.5 text-cerulean" />
                  <span>Drag 360°</span>
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT / MINIMAL ATELIER HERO */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-cerulean">
              Private Label Atelier
            </span>

            <h1 className="mt-4 font-display text-[2.45rem] font-light leading-[0.98] tracking-[-0.02em] text-ink sm:text-[3.35rem] xl:text-[4rem]">
              Apparel Manufacturing{' '}
              <span className="text-coral">&amp;</span>{' '}
              <span className="block italic text-cerulean">
                Product Development<span className="not-italic text-coral">.</span>
              </span>
            </h1>

            <p className="mt-5 max-w-[28rem] text-[15px] leading-[1.65] text-ash">
              Custom woven fashion, athletic jerseys, and organic knitwear—sampled
              in 7–14 days and produced factory-direct.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <MagneticAction
                href="/start"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#226192] to-[#173F62] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white shadow-[0_12px_26px_-8px_rgba(23,63,98,0.45)] transition-all hover:from-[#EF8557] hover:to-[#C9582A] sm:w-auto"
              >
                Start Collection
                <ArrowUpRight className="h-4 w-4" />
              </MagneticAction>
              <MagneticAction
                href="/start"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-cerulean/25 bg-paper px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:border-coral sm:w-auto"
              >
                <Upload className="h-3.5 w-3.5 text-cerulean" />
                Upload Tech Pack
              </MagneticAction>
            </div>

            {/* Clean Inline Key Figures */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t hairline-light pt-6">
              {[
                { k: '65,000+', l: 'Monthly Output' },
                { k: '7–14 Days', l: 'Sample TAT' },
                { k: 'SEDEX · GOTS', l: 'Certified' },
              ].map((stat) => (
                <div key={stat.l}>
                  <div className="whitespace-nowrap font-display text-xl font-medium text-cerulean sm:text-2xl">
                    {stat.k}
                  </div>
                  <div className="mt-0.5 text-[9.5px] font-medium uppercase tracking-[0.12em] text-ash">
                    {stat.l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
