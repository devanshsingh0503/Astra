import Link from 'next/link';
import { SITE_META } from '@/data/manufacturer';

const FOOTER_LINKS = [
  { label: '3D Studio', href: '/' },
  { label: 'Capabilities', href: '/capabilities' },
  { label: 'Fabric Finishes', href: '/finishes' },
  { label: 'Process & QC', href: '/process' },
  { label: 'Factory Tour', href: '/factory' },
  { label: 'Start Collection', href: '/start' },
] as const;

export function SiteFooter() {
  return (
    <footer
      className="relative overflow-hidden bg-[#143552] pb-10 pt-14 text-bone sm:pb-12 sm:pt-16"
      style={{
        backgroundImage:
          'repeating-linear-gradient(-45deg, rgba(255,255,255,0.022) 0px, rgba(255,255,255,0.022) 1px, transparent 1px, transparent 12px), linear-gradient(180deg, #173F62 0%, #143552 100%)',
      }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#226192] via-[#EF8557] to-[#226192]"
      />
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-coral/40 bg-cerulean shadow-sm">
                <span className="font-display text-xl italic text-paper">A</span>
              </div>
              <div>
                <div className="font-display text-xl font-medium tracking-[0.16em] text-paper sm:text-2xl">
                  ASTRA APPAREL
                </div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F6B292]">
                  PRIVATE LABEL STUDIO · DIRECT EXPORT
                </div>
              </div>
            </Link>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-bone/80">
              Integrated private-label apparel and knitwear production uniting
              woven fashion, technical jerseys, GOTS fleece, and global delivery.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-bone/75">
              <span>SEDEX SMETA</span>
              <span>·</span>
              <span>GOTS Organic</span>
              <span>·</span>
              <span>OEKO-TEX 100</span>
              <span>·</span>
              <span>AQL 2.5</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F6B292]">
              Navigation
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs text-bone/80">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#F6B292]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F6B292]">
              Production &amp; Contact
            </div>
            <div className="mt-4 rounded-2xl border border-white/14 bg-white/6 p-4 text-xs backdrop-blur-xs">
              <div className="font-semibold text-paper">
                {SITE_META.wovenUnit} &amp; {SITE_META.knitUnit}
              </div>
              <p className="mt-1.5 text-bone/75">
                Direct factory sourcing with 7–14 day physical sampling and FOB,
                CIF &amp; DDP freight worldwide.
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-6 text-xs font-semibold text-[#F6B292]">
              <span>{SITE_META.phone}</span>
              <span>{SITE_META.email}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-6 text-[10px] uppercase tracking-[0.16em] text-bone/70 sm:flex-row">
          <span>© 2026 ASTRA APPAREL · ALL RIGHTS RESERVED</span>
          <span>DIRECT PRIVATE LABEL EXPORT</span>
        </div>
      </div>
    </footer>
  );
}
