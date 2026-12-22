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
import { TypewriterBanner } from '@/components/ui/TypewriterBanner';
import {
  ETHICS_TYPEWRITER_STRINGS,
  JERSEY_CHAPTERS,
  JERSEY_COLORWAYS,
  SITE_META,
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
      className="relative border-b hairline-light bg-bone text-ink"
    >
      <div className="mx-auto max-w-[1440px] px-5 pt-20 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT / STICKY STUDIO CYCLORAMA */}
          <div
            id="jersey-stage"
            className="lg:col-span-7 lg:sticky lg:top-20 lg:h-[calc(100dvh-5.75rem)] lg:self-start"
          >
            <div className="relative flex h-[56vh] min-h-[420px] flex-col overflow-hidden border hairline-light bg-[radial-gradient(circle_at_50%_42%,#FAF9F6_0%,#EAE6DE_62%,#DDD7CB_100%)] p-3.5 sm:h-[62vh] lg:h-full lg:p-5">
              {/* Top Stage Controls */}
              <div className="relative z-10 flex shrink-0 flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-3">
                  <span className="border border-cerulean/30 bg-paper px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-cerulean">
                    3D Garment Sample
                  </span>
                  <span className="hidden text-[11px] font-medium text-ash sm:inline">
                    {selectedColorway.pantone} · {selectedFinish.gsm}
                  </span>
                </div>

                <div className="flex items-center gap-1 border hairline-light bg-paper p-1">
                  {RENDER_MODES.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setRenderMode(m.id)}
                      className={`px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors ${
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
                    className="ml-1 border-l hairline-light pl-2 pr-1.5 text-ash transition-colors hover:text-cerulean"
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
              <div className="relative z-10 flex shrink-0 flex-col gap-2.5 border-t hairline-light bg-paper/90 px-3 pt-2.5 pb-1 backdrop-blur-xs sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-2.5">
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
                        className={`h-5 w-5 rounded-full border transition-transform ${
                          active
                            ? 'scale-125 border-cerulean ring-2 ring-coral'
                            : 'border-ink/25 hover:scale-110'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    );
                  })}
                  <span className="ml-1 text-xs font-semibold text-ink">
                    {selectedColorway.name}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-ash">
                    <Move3d className="h-3.5 w-3.5 text-cerulean" />
                    Drag to spin · Scroll
                  </span>
                  <div className="flex items-center gap-2 text-[10px] font-semibold text-cerulean">
                    <span>{currentChapter.index}</span>
                    <div className="h-1.5 w-14 overflow-hidden bg-ink/12">
                      <div
                        ref={progressBarRef}
                        className="h-full bg-coral transition-[width] duration-75"
                        style={{ width: '8%' }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT / HERO + 4 SCROLL CHAPTERS */}
          <div className="flex flex-col pb-40 lg:col-span-5">
            <div className="flex min-h-[calc(100dvh-5.75rem)] flex-col justify-between pb-6 pt-1 lg:pt-3">
              <div>
                <div className="inline-flex items-center gap-2 border border-cerulean/25 bg-paper px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-cerulean">
                  <span>{SITE_META.established}</span>
                  <span className="text-coral">·</span>
                  <span>{SITE_META.hubs}</span>
                </div>

                <h1 className="mt-4 font-display text-5xl font-normal leading-[0.95] tracking-tight text-ink sm:text-[3.5rem] xl:text-[4.15rem]">
                  Apparel Manufacturing &amp;{' '}
                  <span className="italic text-cerulean">Product Development</span>.
                </h1>

                <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-ash sm:text-[15px]">
                  Private-label woven fashion, tailored menswear, sublimated athletic
                  jerseys, and GOTS-certified hoodies made in India with 7–14 day
                  sampling and zero buying-agent markups.
                </p>

                <div className="mt-4 border-l-4 border-coral bg-paper px-4 py-2.5">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cerulean">
                    Direct Factory Standard
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-ink sm:text-sm">
                    <TypewriterBanner strings={ETHICS_TYPEWRITER_STRINGS} />
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href="#start"
                    className="inline-flex items-center gap-2 bg-cerulean px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-cerulean-deep"
                  >
                    Start Your Collection
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#start"
                    className="inline-flex items-center gap-2 border border-coral bg-coral/20 px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-coral"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Upload Tech Pack
                  </a>
                </div>
              </div>

              <div className="mt-6 border-t hairline-light pt-4">
                <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
                  {[
                    { k: '30+ Yrs', l: 'Heritage' },
                    { k: '65K+', l: 'Pcs / Mo' },
                    { k: '3,000+', l: 'Patterns' },
                    { k: '7–14d', l: 'Sampling' },
                    { k: 'SEDEX', l: '& GOTS' },
                  ].map((stat) => (
                    <div key={stat.l}>
                      <div className="font-display text-2xl font-medium text-cerulean">
                        {stat.k}
                      </div>
                      <div className="text-[10px] uppercase tracking-[0.12em] text-ash">
                        {stat.l}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.16em] text-ash">
                  <ArrowDown className="h-3.5 w-3.5 text-coral" />
                  Scroll to inspect stitching, sublimation &amp; fabric finishes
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
                  className={`flex min-h-[68vh] scroll-mt-24 flex-col justify-center border-t hairline-light py-12 transition-opacity duration-300 ${
                    isCurrent ? 'opacity-100' : 'opacity-75 lg:opacity-70'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cerulean">
                      {chap.index}
                    </span>
                    <span className="h-px flex-1 bg-ink/12" />
                    <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-ash">
                      {chap.eyebrow}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-4xl font-normal leading-[1.03] text-ink sm:text-5xl">
                    {chap.title}{' '}
                    <span className="italic text-cerulean">{chap.accentWord}</span>.
                  </h2>

                  <p className="mt-3.5 text-sm leading-relaxed text-ash sm:text-[15px]">
                    {chap.body}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {chap.specs.map((sp) => (
                      <div key={sp.k} className="border hairline-light bg-paper p-3.5">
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
                    <div className="mt-7 border hairline-light bg-paper p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cerulean">
                          Colourway &amp; Fabric Finish Selector
                        </span>
                        <span className="bg-coral/25 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink">
                          165 – 240 GSM
                        </span>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2 border-b hairline-light pb-4">
                        <span className="mr-1 text-[10px] font-medium uppercase tracking-[0.14em] text-ash">
                          Shade:
                        </span>
                        {JERSEY_COLORWAYS.map((c) => {
                          const active = c.id === selectedColorway.id;
                          return (
                            <button
                              key={`lab-${c.id}`}
                              type="button"
                              onClick={() => setSelectedColorway(c)}
                              className={`inline-flex items-center gap-2 border px-2.5 py-1.5 text-[11px] transition-colors ${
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
                              className={`border p-3 text-left transition-colors ${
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

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t hairline-light pt-3">
                        <span className="text-[11px] text-ash">
                          {selectedColorway.fabricNote}
                        </span>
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
