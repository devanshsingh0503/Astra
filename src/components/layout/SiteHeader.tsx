'use client';

import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const NAV_LINKS = [
  { label: '3D Sample', href: '#jersey-stage' },
  { label: 'Capabilities', href: '#specialisations' },
  { label: 'Finishes', href: '#finishes' },
  { label: 'Process & QC', href: '#process' },
  { label: 'Factory Tour', href: '#factory' },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'border-ink/12 bg-bone/95 shadow-xs backdrop-blur-md'
          : 'border-ink/10 bg-bone/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between px-5 lg:px-10">
        <a href="#top" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cerulean bg-paper transition-colors group-hover:bg-cerulean">
            <span className="font-display text-2xl italic leading-none text-cerulean transition-colors group-hover:text-white">
              A
            </span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg font-medium tracking-[0.18em] text-ink">
              ASTRA
            </span>
            <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-cerulean">
              APPAREL · EST. 1995
            </span>
          </div>
        </a>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[11px] font-medium uppercase tracking-[0.15em] text-ink/80 transition-colors hover:text-cerulean"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#start"
            className="hidden items-center gap-2 rounded-full bg-cerulean px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-coral hover:text-ink sm:inline-flex"
          >
            Start Collection
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-ink/20 text-ink lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-ink/10 bg-bone px-6 py-6 lg:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-ink/10 pb-3 text-xs uppercase tracking-[0.16em] text-ink/85"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#start"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-cerulean px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white"
            >
              Upload Tech Pack <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
