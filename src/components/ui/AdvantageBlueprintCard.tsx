'use client';

import type { AdvantageItem } from '@/data/manufacturer';

interface AdvantageBlueprintCardProps {
  readonly advantage: AdvantageItem;
  readonly index: number;
  readonly total: number;
}

const BLUEPRINT_METRICS: Record<string, { readonly kpi: string; readonly note: string }> = {
  '01': { kpi: '0% Commission', note: 'Direct factory floor billing' },
  '02': { kpi: '100% In-House', note: 'Mutual NDA & encrypted CAD archive' },
  '03': { kpi: '300 – 50,000+', note: 'Capsule runs to global retail bulk' },
  '04': { kpi: '99% Accuracy', note: 'First-attempt physical proto fit' },
  '05': { kpi: '3,000+ Blocks', note: 'Graded US / EU / UK pattern archive' },
  '06': { kpi: '100+ Weaves', note: 'GOTS organic, micro-pique & voile' },
};

function BlueprintArtwork({ code }: { readonly code: string }) {
  switch (code) {
    case '01':
      return (
        <svg viewBox="0 0 320 150" className="h-36 w-full" aria-hidden="true">
          {/* Direct factory to brand bridge bypassing middleman */}
          <path
            d="M 42 75 Q 160 22 278 75"
            fill="none"
            stroke="#226192"
            strokeWidth="2.5"
            strokeDasharray="6 5"
            className="animate-stitch-flow"
          />
          <path
            d="M 42 75 L 160 118 L 278 75"
            fill="none"
            stroke="#18222C"
            strokeOpacity="0.16"
            strokeWidth="1.5"
            strokeDasharray="3 4"
          />
          {/* Bypassed Broker Node */}
          <circle cx="160" cy="118" r="10" fill="#EAE6DE" stroke="#18222C" strokeOpacity="0.25" />
          <line x1="154" y1="112" x2="166" y2="124" stroke="#EF8557" strokeWidth="2" />
          <text x="160" y="140" textAnchor="middle" fill="#535E69" fontSize="9" fontFamily="sans-serif">
            NO INTERMEDIARY
          </text>
          {/* Factory Hub */}
          <circle cx="42" cy="75" r="16" fill="#226192" />
          <circle cx="42" cy="75" r="22" fill="none" stroke="#226192" strokeOpacity="0.25" />
          <text x="42" y="110" textAnchor="middle" fill="#18222C" fontSize="9" fontWeight="600">
            FACTORY
          </text>
          {/* Your Brand */}
          <circle cx="278" cy="75" r="16" fill="#EF8557" />
          <circle cx="278" cy="75" r="22" fill="none" stroke="#EF8557" strokeOpacity="0.3" />
          <text x="278" y="110" textAnchor="middle" fill="#18222C" fontSize="9" fontWeight="600">
            YOUR BRAND
          </text>
        </svg>
      );
    case '02':
      return (
        <svg viewBox="0 0 320 150" className="h-36 w-full" aria-hidden="true">
          {/* Stitched NDA Pattern Shield */}
          <path
            d="M 160 18 L 220 42 V 84 C 220 112 194 130 160 138 C 126 130 100 112 100 84 V 42 Z"
            fill="#EAE6DE"
            stroke="#226192"
            strokeWidth="2"
          />
          <path
            d="M 160 28 L 210 48 V 82 C 210 104 188 119 160 126 C 132 119 110 104 110 82 V 48 Z"
            fill="none"
            stroke="#EF8557"
            strokeWidth="1.5"
            strokeDasharray="5 4"
            className="animate-stitch-flow"
          />
          <rect x="145" y="70" width="30" height="24" rx="5" fill="#226192" />
          <path
            d="M 151 70 V 62 A 9 9 0 0 1 169 62 V 70"
            fill="none"
            stroke="#226192"
            strokeWidth="2.5"
          />
          <circle cx="160" cy="82" r="3" fill="#EF8557" />
        </svg>
      );
    case '03':
      return (
        <svg viewBox="0 0 320 150" className="h-36 w-full" aria-hidden="true">
          {/* Modular MOQ Capsule to Bulk Scale */}
          {[
            { x: 46, h: 36, label: '300', fill: '#EF8557' },
            { x: 108, h: 56, label: '1,500', fill: '#226192' },
            { x: 170, h: 78, label: '10,000', fill: '#226192' },
            { x: 232, h: 100, label: '50,000+', fill: '#194A70' },
          ].map((bar) => (
            <g key={bar.label}>
              <rect
                x={bar.x}
                y={120 - bar.h}
                width="42"
                height={bar.h}
                rx="10"
                fill={bar.fill}
                fillOpacity="0.9"
              />
              <text
                x={bar.x + 21}
                y={112 - bar.h}
                textAnchor="middle"
                fill="#18222C"
                fontSize="10"
                fontWeight="600"
              >
                {bar.label}
              </text>
            </g>
          ))}
          <path
            d="M 55 74 Q 155 44 252 14"
            fill="none"
            stroke="#EF8557"
            strokeWidth="2"
            strokeDasharray="5 4"
            className="animate-stitch-flow"
          />
        </svg>
      );
    case '04':
      return (
        <svg viewBox="0 0 320 150" className="h-36 w-full" aria-hidden="true">
          {/* Tailor CAD Ruler & Rapid Timeline */}
          <rect x="30" y="54" width="260" height="38" rx="10" fill="#EAE6DE" stroke="#226192" strokeWidth="1.5" />
          {Array.from({ length: 15 }).map((_, i) => (
            <line
              key={i}
              x1={46 + i * 16}
              y1={54}
              x2={46 + i * 16}
              y2={i % 2 === 0 ? 70 : 63}
              stroke="#226192"
              strokeWidth="1.5"
              strokeOpacity="0.6"
            />
          ))}
          <circle cx="84" cy="112" r="10" fill="#226192" />
          <text x="84" y="136" textAnchor="middle" fill="#18222C" fontSize="9" fontWeight="600">
            DAY 1 BRIEF
          </text>
          <line
            x1="94"
            y1="112"
            x2="226"
            y2="112"
            stroke="#EF8557"
            strokeWidth="2.5"
            strokeDasharray="6 4"
            className="animate-stitch-flow"
          />
          <circle cx="236" cy="112" r="10" fill="#EF8557" />
          <text x="236" y="136" textAnchor="middle" fill="#18222C" fontSize="9" fontWeight="600">
            DAY 7–14 SAMPLE
          </text>
        </svg>
      );
    case '05':
      return (
        <svg viewBox="0 0 320 150" className="h-36 w-full" aria-hidden="true">
          {/* Overlapping Pattern Blocks */}
          <g transform="rotate(-7 120 80)">
            <rect x="74" y="30" width="84" height="96" rx="12" fill="#DFDAD0" stroke="#226192" strokeOpacity="0.4" />
          </g>
          <g transform="rotate(6 190 80)">
            <rect x="154" y="28" width="84" height="96" rx="12" fill="#F7F5F0" stroke="#EF8557" strokeWidth="1.5" />
          </g>
          {/* Center Jersey / Garment Pattern Block */}
          <path
            d="M 126 30 L 146 24 Q 160 36 174 24 L 194 30 L 214 52 L 196 68 L 188 58 V 124 H 132 V 58 L 124 68 L 106 52 Z"
            fill="#EAE6DE"
            stroke="#226192"
            strokeWidth="2"
          />
          <path
            d="M 140 52 H 180 M 160 36 V 116"
            stroke="#EF8557"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            className="animate-stitch-flow"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 320 150" className="h-36 w-full" aria-hidden="true">
          {/* Layered Fabric Swatch Fan */}
          {[
            { angle: -18, fill: '#DFDAD0', label: 'VOILE' },
            { angle: -6, fill: '#226192', label: 'PIQUE' },
            { angle: 6, fill: '#EF8557', label: 'GOTS' },
            { angle: 18, fill: '#194A70', label: 'TERRY' },
          ].map((sw) => (
            <g key={sw.label} transform={`rotate(${sw.angle} 160 128)`}>
              <rect
                x="130"
                y="24"
                width="60"
                height="96"
                rx="12"
                fill={sw.fill}
                stroke="#F7F5F0"
                strokeWidth="2"
              />
            </g>
          ))}
          <circle cx="160" cy="116" r="7" fill="#F7F5F0" stroke="#18222C" strokeWidth="2" />
        </svg>
      );
  }
}

export function AdvantageBlueprintCard({
  advantage,
  index,
  total,
}: AdvantageBlueprintCardProps) {
  const meta = BLUEPRINT_METRICS[advantage.code] ?? {
    kpi: advantage.sourceTag,
    note: 'Verified production metric',
  };

  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-cerulean/25 bg-paper p-7 shadow-[0_8px_30px_rgba(24,34,44,0.05)] sm:p-9">
      {/* Subtle architectural weave blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #226192 1px, transparent 1px), linear-gradient(to bottom, #226192 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-cerulean/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-cerulean">
            <span className="h-1.5 w-1.5 rounded-full bg-coral" />
            Spec 0{index + 1} / 0{total}
          </span>
          <span className="rounded-full bg-coral/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
            {advantage.sourceTag}
          </span>
        </div>

        {/* Custom Animated Garment SVG Blueprint */}
        <div
          key={advantage.code}
          className="animate-blueprint-in my-6 flex items-center justify-center rounded-2xl border hairline-light bg-bone/75 p-4"
        >
          <BlueprintArtwork code={advantage.code} />
        </div>

        <h3 className="font-display text-3xl font-normal leading-tight text-ink sm:text-4xl">
          {advantage.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-ash">
          {advantage.description}
        </p>
      </div>

      <div className="relative z-10 mt-8 flex items-center justify-between rounded-2xl border hairline-light bg-bone/90 px-5 py-4">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ash">
            Standard Metric
          </div>
          <div className="mt-0.5 font-display text-2xl font-medium text-cerulean">
            {meta.kpi}
          </div>
        </div>
        <div className="max-w-[11rem] text-right text-[11px] leading-snug text-ash">
          {meta.note}
        </div>
      </div>
    </div>
  );
}
