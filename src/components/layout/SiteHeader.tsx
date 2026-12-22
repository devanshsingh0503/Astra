'use client';

import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { MagneticAction } from '@/components/ui/MagneticAction';

const NAV_LINKS = [
  { num: '01', label: '3D Sample', href: '#jersey-stage', id: 'jersey-stage' },
  { num: '02', label: 'Capabilities', href: '#specialisations', id: 'specialisations' },
  { num: '03', label: 'Finishes', href: '#finishes', id: 'finishes' },
  { num: '04', label: 'Process & QC', href: '#process', id: 'process' },
  { num: '05', label: 'Factory Tour', href: '#factory', id: 'factory' },
] as const;

const SCROLL_RING_CIRCUMFERENCE = 2 * Math.PI * 7;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const underlineRef = useRef<HTMLSpanElement | null>(null);
  const ringCircleRef = useRef<SVGCircleElement | null>(null);
  const chapterLabelRef = useRef<HTMLSpanElement | null>(null);

  const positionIndicator = useCallback((idx: number) => {
    const linkEl = linkRefs.current[idx];
    const barEl = underlineRef.current;
    if (!linkEl || !barEl) return;
    barEl.style.width = `${linkEl.offsetWidth}px`;
    barEl.style.transform = `translate3d(${linkEl.offsetLeft}px, 0, 0)`;
    barEl.style.opacity = '1';
  }, []);

  useEffect(() => {
    const targetIdx = hoverIdx !== null ? hoverIdx : activeIdx;
    positionIndicator(targetIdx);
  }, [activeIdx, hoverIdx, positionIndicator]);

  useEffect(() => {
    let rafId = 0;

    const syncScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled((prev) => {
        const next = y > 24;
        return prev === next ? prev : next;
      });

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const progress = Math.max(0, Math.min(1, y / maxScroll));

      if (ringCircleRef.current) {
        const offset = SCROLL_RING_CIRCUMFERENCE * (1 - progress);
        ringCircleRef.current.style.strokeDashoffset = `${offset.toFixed(2)}`;
      }

      let foundIdx = 0;
      for (let i = 0; i < NAV_LINKS.length; i += 1) {
        const el = document.getElementById(NAV_LINKS[i]!.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 240) {
          foundIdx = i;
        }
      }

      setActiveIdx((prev) => (prev === foundIdx ? prev : foundIdx));
      if (chapterLabelRef.current) {
        chapterLabelRef.current.textContent = `${NAV_LINKS[foundIdx]!.num} / 0${NAV_LINKS.length}`;
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(syncScroll);
    };

    const onResize = () => {
      syncScroll();
      positionIndicator(hoverIdx !== null ? hoverIdx : activeIdx);
    };

    syncScroll();
    document.fonts?.ready.then(() => {
      positionIndicator(hoverIdx !== null ? hoverIdx : activeIdx);
    });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [activeIdx, hoverIdx, positionIndicator]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'border-ink/12 bg-paper/90 shadow-[0_8px_30px_-18px_rgba(24,34,44,0.22)] backdrop-blur-md'
          : 'border-ink/10 bg-bone/85 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-6 px-5 lg:px-10">
        {/* Left: Woven Atelier Monogram & Engraved Rule Wordmark */}
        <a href="#top" className="group flex shrink-0 items-center gap-3.5">
          <svg
            viewBox="0 0 34 34"
            className="h-8.5 w-8.5 shrink-0 text-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            aria-hidden="true"
          >
            <rect
              x="1.5"
              y="1.5"
              width="31"
              height="31"
              rx="9"
              fill="#F7F5F0"
              stroke="#226192"
              strokeWidth="1.25"
            />
            <path
              d="M 10.5 24 L 17 9 L 23.5 24"
              fill="none"
              stroke="#18222C"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line
              x1="7.5"
              y1="19"
              x2="26.5"
              y2="19"
              stroke="#EF8557"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>

          <div className="flex items-center gap-3">
            <span className="font-display text-[1.45rem] font-normal tracking-[0.22em] text-ink">
              ASTRA
            </span>
            <span aria-hidden="true" className="hidden h-5 w-px bg-ink/16 sm:block" />
            <div className="hidden flex-col leading-[1.2] sm:flex">
              <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-cerulean">
                Noida · Ludhiana
              </span>
              <span className="text-[8.5px] uppercase tracking-[0.16em] text-ash">
                Atelier Est. 1995
              </span>
            </div>
          </div>
        </a>

        {/* Center: Indexed Navigation with DOM-Measured Elastic Indicator Bar */}
        <nav
          ref={navRef}
          aria-label="Primary Navigation"
          onMouseLeave={() => setHoverIdx(null)}
          className="relative hidden h-full items-center gap-6 lg:flex xl:gap-8"
        >
          {NAV_LINKS.map((item, idx) => {
            const isActive = activeIdx === idx;
            const isHighlighted = hoverIdx !== null ? hoverIdx === idx : isActive;
            return (
                <a
                  key={item.href}
                  ref={(el) => {
                    linkRefs.current[idx] = el;
                  }}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  onMouseEnter={() => setHoverIdx(idx)}
                  className="group inline-flex h-full items-center px-1 text-[11px] uppercase tracking-[0.15em] transition-colors"
                >
                  <span className="inline-flex items-baseline gap-1.5">
                    <span
                      className={`font-display text-[11px] italic transition-colors duration-200 ${
                        isHighlighted ? 'text-coral-deep' : 'text-ash/60'
                      }`}
                    >
                      {item.num}
                    </span>
                    <span
                      className={`font-medium transition-colors duration-200 ${
                        isHighlighted ? 'text-ink' : 'text-ink/70 group-hover:text-ink'
                      }`}
                    >
                      {item.label}
                    </span>
                  </span>
                </a>
            );
          })}

          {/* Weighted Silk Underline Track Gliding Under Hovered / Active Link */}
          <span
            ref={underlineRef}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-[2px] rounded-full bg-gradient-to-r from-[#226192] to-[#EF8557] opacity-0 transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ width: 0 }}
          />
        </nav>

          {/* Mobile / Tablet Live Section Trigger (visible between sm and lg where inline nav collapses) */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-ink/15 bg-paper/90 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-cerulean md:inline-flex lg:hidden"
          >
            <span className="font-display italic text-coral-deep">
              {NAV_LINKS[activeIdx]?.num}
            </span>
            <span>{NAV_LINKS[activeIdx]?.label}</span>
          </button>

          {/* Right: Minimal Progress Dial + Curtain-Reveal Magnetic CTA */}
          <div className="flex shrink-0 items-center gap-2.5 sm:gap-4">
            <div className="hidden items-center gap-2 xl:flex" aria-hidden="true">
              <svg viewBox="0 0 18 18" className="h-[18px] w-[18px] -rotate-90">
                <circle
                  cx="9"
                  cy="9"
                  r="7"
                  fill="none"
                  stroke="rgba(24, 34, 44, 0.14)"
                  strokeWidth="1.5"
                />
                <circle
                  ref={ringCircleRef}
                  cx="9"
                  cy="9"
                  r="7"
                  fill="none"
                  stroke="#226192"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeDasharray={SCROLL_RING_CIRCUMFERENCE}
                  strokeDashoffset={SCROLL_RING_CIRCUMFERENCE}
                />
              </svg>
              <span
                ref={chapterLabelRef}
                className="font-mono text-[10px] font-medium tracking-[0.14em] text-ash"
              >
                01 / 05
              </span>
            </div>

            <a
              href="#start"
              className="inline-flex items-center gap-1.5 rounded-full bg-cerulean px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-paper sm:hidden"
            >
              <span>Inquire</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>

            <MagneticAction
              href="#start"
              className="group relative hidden items-center overflow-hidden rounded-full bg-cerulean px-5 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-paper transition-colors duration-300 hover:bg-[#173F62] sm:inline-flex"
            >
              <span className="relative block h-4 overflow-hidden">
                <span className="flex h-4 items-center gap-2 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                  <span>Start Collection</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-4 items-center gap-2 text-[#F6B292] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
                >
                  <span>Upload Tech Pack</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </span>
            </MagneticAction>

            <button
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((o) => !o)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/18 text-ink transition-colors hover:border-cerulean lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-ink/10 bg-paper/98 px-5 py-5 backdrop-blur-lg lg:hidden">
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item, idx) => {
                const isActive = activeIdx === idx;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[46px] items-center justify-between border-b border-ink/8 py-2.5 text-xs uppercase tracking-[0.16em]"
                  >
                    <span className="flex items-baseline gap-2.5">
                      <span className="font-display italic text-coral-deep">{item.num}</span>
                      <span className={isActive ? 'font-semibold text-cerulean' : 'text-ink/85'}>
                        {item.label}
                      </span>
                    </span>
                    {isActive && <span className="h-1.5 w-4 rounded-full bg-coral" />}
                  </a>
                );
              })}
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href="#start"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-cerulean px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-paper"
                >
                  Upload Tech Pack <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="#factory"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-ink/18 bg-bone px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink"
                >
                  Noida &amp; Ludhiana Tour
                </a>
              </div>
            </div>
          </div>
        )}
    </header>
  );
}
