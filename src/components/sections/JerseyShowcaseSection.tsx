'use client';

import {
  ArrowDown,
  ArrowUpRight,
  Move3d,
  RotateCcw,
  Upload,
} from 'lucide-react';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import type { RenderInspectMode } from '@/components/three/JerseyCanvas';
import { MagneticAction } from '@/components/ui/MagneticAction';
import { TypewriterBanner } from '@/components/ui/TypewriterBanner';
import {
  ETHICS_TYPEWRITER_STRINGS,
  JERSEY_CHAPTERS,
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
  const sectionRef = useRef<HTMLElement | null>(null);
  const scrollProgressRef = useRef(0);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const [selectedColorway, setSelectedColorway] = useState(JERSEY_COLORWAYS[0]!);
  const [selectedFinish, setSelectedFinish] = useState(TEXTILE_FINISH_PRESETS[0]!);
  const [renderMode, setRenderMode] = useState<RenderInspectMode>('studio');
  const [resetSignal, setResetSignal] = useState(0);

  useEffect(() => {
    let ticking = false;

    const updateProgress = () => {
      ticking = false;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = -rect.top / scrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      scrollProgressRef.current = clamped;

      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${Math.max(8, Math.round(clamped * 100))}%`;
      }

      const chapterIdx = Math.min(
        JERSEY_CHAPTERS.length - 1,
        Math.floor(clamped * JERSEY_CHAPTERS.length * 0.999),
      );
      setActiveChapter((prev) => (prev === chapterIdx ? prev : chapterIdx));
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const currentChapter = JERSEY_CHAPTERS[activeChapter] ?? JERSEY_CHAPTERS[0]!;

  return (
    <section
      id="top"
      ref={sectionRef}
      className="atelier-weave atelier-glow-coral relative border-b hairline-light bg-bone text-ink"
    >
      <div className="mx-auto max-w-[1360px] px-4 pt-20 sm:px-6 sm:pt-22 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
          {/* LEFT / STICKY STUDIO CYCLORAMA */}
          <div
            id="jersey-stage"
            className="lg:col-span-7 lg:sticky lg:top-22 lg:h-[calc(100dvh-6.5rem)] lg:self-start"
          >
            <div className="atelier-card relative flex h-[48vh] min-h-[340px] flex-col overflow-hidden rounded-3xl border border-cerulean/18 bg-[radial-gradient(circle_at_48%_36%,#FFFDF9_0%,#F2EDE4_56%,#E0D8C9_100%)] p-3.5 sm:h-[56vh] sm:min-h-[420px] sm:p-5 lg:h-full lg:p-6">
              {/* Top Stage Controls */}
              <div className="relative z-10 flex shrink-0 flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cerulean">
                    3D Garment Sample
                  </span>
                  <span className="hidden text-[11px] text-ash sm:inline">
                    {selectedColorway.pantone} · {selectedFinish.gsm}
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
                    title="Reset camera rotation"
                    onClick={() => setResetSignal((s) => s + 1)}
                    className="ml-1 rounded-full border-l hairline-light pl-2 pr-2 text-ash transition-colors hover:text-cerulean"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* 3D Canvas Container */}
              <div className="relative z-10 my-1 min-h-0 flex-1 overflow-hidden">
                <JerseyCanvas
                  scrollProgressRef={scrollProgressRef}
                  colorway={selectedColorway}
                  finish={selectedFinish}
                  renderMode={renderMode}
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

                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-ash">
                    <Move3d className="h-3.5 w-3.5 text-cerulean" />
                    <span>
                      <span className="hidden sm:inline">Drag to </span>spin · Scroll
                    </span>
                  </span>
                  <div className="flex items-center gap-2 text-[10px] font-semibold text-cerulean">
                    <span>{currentChapter.index}</span>
                    <div className="h-1.5 w-14 overflow-hidden rounded-full bg-ink/12">
                      <div
                        ref={progressBarRef}
                        className="h-full rounded-full bg-coral transition-[width] duration-75"
                        style={{ width: '8%' }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT / LUXURY ATELIER HERO + 4 SCROLL CHAPTERS */}
          <div className="flex flex-col pb-14 lg:col-span-5 lg:pb-32">
            <div className="flex flex-col justify-between gap-7 pb-4 pt-1 lg:min-h-[calc(100dvh-6.5rem)] lg:gap-0 lg:pb-6 lg:pt-2">
              <div>
                {/* Editorial Heritage Dateline */}
                <div className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em]">
                  <span className="font-display text-sm italic text-coral-deep">
                    Est. 1995
                  </span>
                  <span className="h-px flex-1 bg-ink/15" />
                  <span className="text-cerulean">Noida NCR · Ludhiana</span>
                </div>

                {/* Display Headline */}
                <h1 className="mt-5 font-display text-[2.45rem] font-light leading-[0.96] tracking-[-0.02em] text-ink sm:mt-6 sm:text-[3.5rem] xl:text-[4.25rem]">
                  Apparel Manufacturing{' '}
                  <span className="text-coral">&amp;</span>{' '}
                  <span className="block italic text-cerulean">
                    Product Development<span className="not-italic text-coral">.</span>
                  </span>
                </h1>

                <p className="mt-5 max-w-[30rem] text-[15px] leading-[1.65] text-ash">
                  Private-label woven fashion, tailored menswear, sublimated
                  jerseys, and GOTS hoodies crafted in India with 7–14 day
                  sampling and direct factory pricing.
                </p>

                {/* Tactile Standard Card */}
                <div className="atelier-card mt-6 flex items-center gap-4 rounded-2xl border border-ink/10 bg-paper px-5 py-3.5">
                  <span
                    aria-hidden="true"
                    className="h-8 w-[3px] shrink-0 rounded-full bg-gradient-to-b from-cerulean to-coral"
                  />
                  <div className="min-w-0">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cerulean">
                      Direct Factory Standard
                    </div>
                    <div className="mt-0.5 truncate text-xs font-medium text-ink sm:text-[13px]">
                      <TypewriterBanner strings={ETHICS_TYPEWRITER_STRINGS} />
                    </div>
                  </div>
                </div>

                {/* Elevated Magnetic CTAs */}
                <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                  <MagneticAction
                    href="#start"
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#226192] to-[#173F62] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white shadow-[0_12px_26px_-8px_rgba(23,63,98,0.55)] transition-all hover:from-[#EF8557] hover:to-[#C9582A] sm:w-auto"
                  >
                    Start Your Collection
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticAction>
                  <MagneticAction
                    href="#start"
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-cerulean/25 bg-paper px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink shadow-xs transition-colors hover:border-coral hover:bg-coral-wash/40 sm:w-auto"
                  >
                    <Upload className="h-3.5 w-3.5 text-cerulean" />
                    Upload Tech Pack
                  </MagneticAction>
                </div>
              </div>

              {/* Balanced Editorial Metrics Plinth */}
              <div className="mt-4 lg:mt-8">
                <div className="atelier-card relative overflow-hidden rounded-2xl border border-cerulean/18 bg-paper py-3.5 sm:py-4">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-cerulean via-coral to-cerulean"
                  />
                  <div className="grid grid-cols-3 divide-x divide-cerulean/12">
                    {[
                      { k: '65,000+', l: 'Monthly Output' },
                      { k: '7–14 Days', l: 'Sample TAT' },
                      { k: 'SEDEX', l: '& GOTS Certified' },
                    ].map((stat) => (
                      <div key={stat.l} className="px-2.5 sm:px-5">
                        <div className="whitespace-nowrap font-display text-[1.1rem] font-medium tracking-tight text-cerulean sm:text-xl xl:text-[1.45rem]">
                          {stat.k}
                        </div>
                        <div className="mt-1 text-[9px] font-medium uppercase tracking-[0.1em] text-ash sm:text-[10px] sm:tracking-[0.12em]">
                          {stat.l}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2.5 pl-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ash">
                  <ArrowDown className="h-3.5 w-3.5 text-coral" />
                  <span>Scroll to inspect seams, sublimation &amp; finishes</span>
                </div>
              </div>
            </div>

            {JERSEY_CHAPTERS.slice(1).map((chap, idx) => {
              const isLast = idx === JERSEY_CHAPTERS.length - 2;
              const isCurrent = activeChapter === idx + 1;

              return (
                <article
                  key={chap.id}
                  id={chap.id}
                  className={`flex scroll-mt-24 flex-col justify-center border-t hairline-light py-10 transition-opacity duration-300 sm:py-12 lg:min-h-[70vh] lg:py-14 ${
                    isCurrent ? 'opacity-100' : 'opacity-80 lg:opacity-70'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                        isCurrent
                          ? 'bg-cerulean text-white'
                          : 'bg-paper text-cerulean'
                      }`}
                    >
                      {chap.index}
                    </span>
                    <span className="h-px flex-1 bg-cerulean/20" />
                    <span className="rounded-full bg-coral-wash/80 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-ink">
                      {chap.eyebrow}
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-4xl font-normal leading-[1.04] text-ink sm:text-5xl">
                    {chap.title}{' '}
                    <span className="italic text-cerulean">{chap.accentWord}</span>.
                  </h2>

                  <p className="mt-4 text-sm leading-relaxed text-ash sm:text-base">
                    {chap.body}
                  </p>

                  {/* Open borderless spec row */}
                  <div className="mt-8 grid grid-cols-1 gap-5 border-t hairline-light pt-5 sm:grid-cols-3">
                    {chap.specs.map((sp) => (
                      <div key={sp.k}>
                        <div className="text-[10px] uppercase tracking-[0.14em] text-ash">
                          {sp.k}
                        </div>
                        <div className="mt-1 text-xs font-semibold text-ink">
                          {sp.v}
                        </div>
                      </div>
                    ))}
                  </div>

                  {isLast && (
                    <div className="mt-8 rounded-2xl border hairline-light bg-paper p-6">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cerulean">
                          Colourway &amp; Fabric Finish
                        </span>
                        <span className="rounded-full bg-coral/25 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink">
                          165 – 240 GSM
                        </span>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2 border-b hairline-light pb-4">
                        {JERSEY_COLORWAYS.map((c) => {
                          const active = c.id === selectedColorway.id;
                          return (
                            <button
                              key={`lab-${c.id}`}
                              type="button"
                              onClick={() => setSelectedColorway(c)}
                              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] transition-colors ${
                                active
                                  ? 'border-cerulean bg-cerulean/10 font-semibold text-ink'
                                  : 'hairline-light bg-white text-ash hover:border-cerulean/50 hover:text-ink'
                              }`}
                            >
                              <span
                                className="h-3 w-3 rounded-full border border-ink/25"
                                style={{ backgroundColor: c.hex }}
                              />
                              <span>{c.name}</span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-4 grid grid-cols-1 gap-2.5">
                        {TEXTILE_FINISH_PRESETS.map((preset) => {
                          const active = preset.id === selectedFinish.id;
                          return (
                            <button
                              key={preset.id}
                              type="button"
                              onClick={() => setSelectedFinish(preset)}
                              className={`rounded-xl border p-3.5 text-left transition-colors ${
                                active
                                  ? 'border-cerulean bg-bone'
                                  : 'hairline-light bg-white hover:border-cerulean/50'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold text-ink">
                                  {preset.label}
                                </span>
                                <span className="font-mono text-[10px] font-semibold text-cerulean">
                                  {preset.gsm}
                                </span>
                              </div>
                              <p className="mt-1 text-[11px] leading-snug text-ash">
                                {preset.detail}
                              </p>
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-4 flex items-center justify-end border-t hairline-light pt-3">
                        <a
                          href="#start"
                          className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-cerulean hover:underline"
                        >
                          Request Sample Quote <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
