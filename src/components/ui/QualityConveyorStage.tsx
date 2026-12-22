'use client';

import {
  Check,
  ChevronLeft,
  ChevronRight,
  PackageCheck,
  Pause,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { QualityCheckpoint } from '@/data/manufacturer';

interface QualityConveyorStageProps {
  readonly checkpoints: readonly QualityCheckpoint[];
}

interface StageProtocolSpec {
  readonly benchCode: string;
  readonly tolerance: string;
  readonly stampVerdict: string;
  readonly verificationPoints: readonly [string, string, string];
}

const STAGE_PROTOCOLS: readonly StageProtocolSpec[] = [
  {
    benchCode: 'LIGHTBOX · 4-PT AUDIT',
    tolerance: 'ASTM D5430 · ±2% GSM',
    stampVerdict: 'ROLL CLEARED',
    verificationPoints: [
      'Shade-band CSV grouping across dye lots',
      'Digital GSM cutter & torque shrinkage check',
      'Backlit tension table fault mapping per yard',
    ],
  },
  {
    benchCode: 'WASH LAB · BIT GATE',
    tolerance: '0.0° WEFT SKEW LIMIT',
    stampVerdict: 'WASH APPROVED',
    verificationPoints: [
      'Mock garment panel wash prior to spreading',
      'Warp & weft spirality delta verified < 2%',
      'Press-shrink allowance locked into CAD markers',
    ],
  },
  {
    benchCode: 'LINE FLOOR · ROVING',
    tolerance: '30 MIN CADENCE · 3-LIGHT',
    stampVerdict: 'INLINE LOCKED',
    verificationPoints: [
      'Station-by-station roving check every 30 min',
      'SPI stitch density & seam pucker verification',
      'Green / Amber / Coral table escalation cards',
    ],
  },
  {
    benchCode: 'END-LINE · 100% BENCH',
    tolerance: '±0.5 CM POM SPEC',
    stampVerdict: 'PIECE PASSED',
    verificationPoints: [
      'Every finished piece measured across core POMs',
      'Vacuum thread suction & ultrasonic stain spotting',
      'Pull-test & button/snap fastening calibration',
    ],
  },
  {
    benchCode: 'AQL LAB · LEVEL II',
    tolerance: '2.5 MAJOR · 4.0 MINOR',
    stampVerdict: 'LOT CERTIFIED',
    verificationPoints: [
      'Random carton draw from 100% packed batch',
      'Statistical major/minor defect matrix check',
      'Barcoded lot sign-off prior to palletising',
    ],
  },
  {
    benchCode: 'DISPATCH · NEEDLE BELT',
    tolerance: 'Fe 1.0 MM CALIBRATED',
    stampVerdict: 'CARTON SEALED',
    verificationPoints: [
      '3-point calibrated conveyor needle detection',
      'Moisture & desiccant sealed export cartons',
      'Ready for SGS, Intertek & Bureau Veritas sign-off',
    ],
  },
];

function QcInstrumentDiagram({ stageIndex }: { readonly stageIndex: number }) {
  switch (stageIndex) {
    case 0:
      // 4-Point Fabric Roll Inspection Lightbox
      return (
        <svg viewBox="0 0 360 154" className="h-36 w-full" aria-hidden="true">
          <defs>
            <linearGradient id="qcBeam0" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#226192" stopOpacity="0" />
              <stop offset="50%" stopColor="#EF8557" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#226192" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Illuminated Inspection Table */}
          <rect
            x="48"
            y="32"
            width="232"
            height="86"
            rx="14"
            fill="#F7F5F0"
            stroke="#226192"
            strokeWidth="1.5"
          />
          {/* Fabric Roll Core on Left */}
          <ellipse cx="48" cy="75" rx="14" ry="38" fill="#DFDAD0" stroke="#226192" strokeWidth="1.5" />
          <ellipse cx="48" cy="75" rx="5" ry="14" fill="#226192" fillOpacity="0.2" stroke="#226192" strokeWidth="1.2" />
          {/* Woven Thread Grid */}
          <g stroke="#226192" strokeOpacity="0.18" strokeWidth="1">
            <line x1="76" y1="48" x2="262" y2="48" />
            <line x1="76" y1="66" x2="262" y2="66" />
            <line x1="76" y1="84" x2="262" y2="84" />
            <line x1="76" y1="102" x2="262" y2="102" />
            <line x1="110" y1="40" x2="110" y2="110" />
            <line x1="150" y1="40" x2="150" y2="110" />
            <line x1="190" y1="40" x2="190" y2="110" />
            <line x1="230" y1="40" x2="230" y2="110" />
          </g>
          {/* Animated Backlit Optical Scan Sweep */}
          <g className="animate-qc-scan-sweep">
            <rect x="115" y="34" width="54" height="82" fill="url(#qcBeam0)" />
            <line x1="142" y1="34" x2="142" y2="116" stroke="#EF8557" strokeWidth="1.8" strokeDasharray="4 4" />
          </g>
          {/* Shade Band Chips */}
          <g transform="translate(292, 42)">
            <rect x="0" y="0" width="28" height="16" rx="5" fill="#226192" />
            <rect x="0" y="24" width="28" height="16" rx="5" fill="#226192" fillOpacity="0.72" />
            <rect x="0" y="48" width="28" height="16" rx="5" fill="#EF8557" />
          </g>
          <text x="164" y="138" textAnchor="middle" fill="#226192" fontSize="9.5" fontWeight="600" letterSpacing="1.6">
            4-PT LIGHTBOX · SHADE-BAND &amp; GSM CALIBRATION
          </text>
        </svg>
      );

    case 1:
      // Pre-Cut Bit & Wash Approval
      return (
        <svg viewBox="0 0 360 154" className="h-36 w-full" aria-hidden="true">
          {/* L-Square Warp/Weft Calibration Frame */}
          <path
            d="M 88 26 L 88 118 L 266 118"
            fill="none"
            stroke="#226192"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <rect x="92" y="102" width="14" height="14" fill="none" stroke="#EF8557" strokeWidth="1.4" />
          {/* Ghost Post-Wash Skew Guide */}
          <polygon
            points="126,34 246,38 242,102 122,98"
            fill="#DFDAD0"
            fillOpacity="0.45"
            stroke="#535E69"
            strokeOpacity="0.45"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          {/* Calibrated Mock Bit Panel */}
          <rect
            x="124"
            y="34"
            width="120"
            height="66"
            rx="10"
            fill="#F7F5F0"
            stroke="#226192"
            strokeWidth="1.8"
          />
          {/* Animated Grain Axis Line */}
          <line
            x1="184"
            y1="40"
            x2="184"
            y2="94"
            stroke="#EF8557"
            strokeWidth="1.8"
            strokeDasharray="5 5"
            className="animate-stitch-flow"
          />
          <line x1="134" y1="67" x2="234" y2="67" stroke="#226192" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="184" cy="67" r="14" fill="#226192" fillOpacity="0.1" stroke="#226192" strokeWidth="1.5" />
          <circle cx="184" cy="67" r="4" fill="#EF8557" />
          <text x="180" y="138" textAnchor="middle" fill="#226192" fontSize="9.5" fontWeight="600" letterSpacing="1.6">
            MOCK WASH BIT PANEL · 90° ZERO-SKEW LOCK
          </text>
        </svg>
      );

    case 2:
      // Inline Stitching Roving QC
      return (
        <svg viewBox="0 0 360 154" className="h-36 w-full" aria-hidden="true">
          {/* Running Lockstitch Seam Wave */}
          <rect x="44" y="54" width="204" height="44" rx="14" fill="#F7F5F0" stroke="#226192" strokeWidth="1.5" />
          <line
            x1="60"
            y1="76"
            x2="232"
            y2="76"
            stroke="#226192"
            strokeWidth="2.4"
            strokeDasharray="9 6"
            strokeLinecap="round"
            className="animate-stitch-flow"
          />
          <path
            d="M 62 76 Q 74 62 86 76 T 110 76 T 134 76 T 158 76 T 182 76 T 206 76 T 230 76"
            fill="none"
            stroke="#EF8557"
            strokeWidth="1.4"
            strokeDasharray="4 4"
            className="animate-stitch-flow"
          />
          {/* Traffic-Light Station Card */}
          <rect x="266" y="32" width="52" height="86" rx="18" fill="#F7F5F0" stroke="#226192" strokeWidth="1.5" />
          <circle cx="292" cy="52" r="9" fill="#226192" />
          <circle cx="292" cy="52" r="13" fill="none" stroke="#226192" strokeOpacity="0.28" strokeWidth="1.5" />
          <circle cx="292" cy="76" r="8" fill="#EF8557" fillOpacity="0.55" />
          <circle cx="292" cy="99" r="8" fill="#DFDAD0" stroke="#535E69" strokeOpacity="0.4" strokeWidth="1.2" />
          <text x="180" y="138" textAnchor="middle" fill="#226192" fontSize="9.5" fontWeight="600" letterSpacing="1.6">
            30-MIN INLINE ROVING CARD · 301 LOCKSTITCH
          </text>
        </svg>
      );

    case 3:
      // 100% End-of-Line Table Check (POM Caliper)
      return (
        <svg viewBox="0 0 360 154" className="h-36 w-full" aria-hidden="true">
          {/* Garment Silhouette Flat-Lay */}
          <path
            d="M 142 32 L 160 28 C 168 35 192 35 200 28 L 218 32 L 246 48 L 236 70 L 216 60 L 216 112 L 144 112 L 144 60 L 124 70 L 114 48 Z"
            fill="#F7F5F0"
            stroke="#226192"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Horizontal Chest POM Measurement Caliper */}
          <line
            x1="146"
            y1="66"
            x2="214"
            y2="66"
            stroke="#EF8557"
            strokeWidth="1.8"
            strokeDasharray="4 4"
            className="animate-stitch-flow"
          />
          <circle cx="146" cy="66" r="3" fill="#EF8557" />
          <circle cx="214" cy="66" r="3" fill="#EF8557" />
          {/* Vertical High Point Shoulder to Hem POM */}
          <line x1="258" y1="30" x2="258" y2="112" stroke="#226192" strokeWidth="1.4" />
          <line x1="252" y1="30" x2="264" y2="30" stroke="#226192" strokeWidth="1.4" />
          <line x1="252" y1="112" x2="264" y2="112" stroke="#226192" strokeWidth="1.4" />
          <rect x="266" y="61" width="52" height="20" rx="8" fill="#226192" fillOpacity="0.1" stroke="#226192" strokeWidth="1" />
          <text x="292" y="74" textAnchor="middle" fill="#226192" fontSize="8.5" fontWeight="700">
            POM ±0.5
          </text>
          <text x="180" y="138" textAnchor="middle" fill="#226192" fontSize="9.5" fontWeight="600" letterSpacing="1.6">
            100% FULL POM TABLE &amp; THREAD TRIM CHECK
          </text>
        </svg>
      );

    case 4:
      // AQL 2.5 Statistical Sampling
      return (
        <svg viewBox="0 0 360 154" className="h-36 w-full" aria-hidden="true">
          {/* Baseline */}
          <line x1="58" y1="110" x2="302" y2="110" stroke="#226192" strokeOpacity="0.35" strokeWidth="1.4" />
          {/* Sampling Carton Bars */}
          {[
            { x: 76, h: 24, active: false },
            { x: 108, h: 42, active: false },
            { x: 140, h: 66, active: true },
            { x: 172, h: 74, active: true },
            { x: 204, h: 58, active: true },
            { x: 236, h: 36, active: false },
            { x: 268, h: 20, active: false },
          ].map((bar) => (
            <rect
              key={bar.x}
              x={bar.x}
              y={110 - bar.h}
              width="22"
              height={bar.h}
              rx="6"
              fill={bar.active ? '#226192' : '#DFDAD0'}
              fillOpacity={bar.active ? 0.9 : 0.75}
            />
          ))}
          {/* Acceptance Threshold Line */}
          <line
            x1="58"
            y1="52"
            x2="302"
            y2="52"
            stroke="#EF8557"
            strokeWidth="1.8"
            strokeDasharray="6 4"
            className="animate-stitch-flow"
          />
          <rect x="234" y="28" width="68" height="18" rx="9" fill="#EF8557" fillOpacity="0.18" stroke="#EF8557" strokeWidth="1.1" />
          <text x="268" y="40" textAnchor="middle" fill="#18222C" fontSize="8.5" fontWeight="700">
            &lt; 0.4% LIMIT
          </text>
          <text x="180" y="138" textAnchor="middle" fill="#226192" fontSize="9.5" fontWeight="600" letterSpacing="1.6">
            ANSI / ASQ LEVEL-II STATISTICAL SAMPLING
          </text>
        </svg>
      );

    default:
      // Stage 06: Metal Detection & Third-Party Audit (Carton Sealing)
      return (
        <svg viewBox="0 0 360 154" className="h-36 w-full" aria-hidden="true">
          {/* Conveyor Belt Bed */}
          <rect x="44" y="96" width="272" height="18" rx="9" fill="#DFDAD0" stroke="#226192" strokeWidth="1.5" />
          {[62, 102, 142, 182, 222, 262, 298].map((rx) => (
            <circle key={rx} cx={rx} cy="105" r="4" fill="#226192" fillOpacity="0.6" />
          ))}
          {/* Metal Detector Tunnel Arch */}
          <path
            d="M 118 96 L 118 38 C 118 31 124 26 132 26 L 188 26 C 196 26 202 31 202 38 L 202 96"
            fill="#F7F5F0"
            stroke="#226192"
            strokeWidth="2"
          />
          {/* Animated Scan Arch Sensor Line */}
          <line
            x1="128"
            y1="52"
            x2="192"
            y2="52"
            stroke="#EF8557"
            strokeWidth="1.8"
            strokeDasharray="4 4"
            className="animate-stitch-flow"
          />
          {/* Sealed Export Carton Exiting on Belt */}
          <g className="animate-qc-scan-sweep">
            <rect x="148" y="60" width="44" height="36" rx="7" fill="#226192" />
            <path d="M 164 78 L 169 83 L 179 72" fill="none" stroke="#F7F5F0" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          {/* SGS / SEDEX Ready Badge */}
          <rect x="228" y="40" width="84" height="30" rx="15" fill="#F7F5F0" stroke="#EF8557" strokeWidth="1.5" />
          <text x="270" y="59" textAnchor="middle" fill="#18222C" fontSize="9" fontWeight="700" letterSpacing="0.8">
            SEALED · SGS
          </text>
          <text x="180" y="138" textAnchor="middle" fill="#226192" fontSize="9.5" fontWeight="600" letterSpacing="1.6">
            NEEDLE DETECTOR TUNNEL &amp; THIRD-PARTY SEAL
          </text>
        </svg>
      );
  }
}

export function QualityConveyorStage({ checkpoints }: QualityConveyorStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [inView, setInView] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);

  const isRunning = inView && !hoverPaused && !manualPaused;
  const activeGate = checkpoints[activeIdx] ?? checkpoints[0]!;
  const activeProtocol = STAGE_PROTOCOLS[activeIdx] ?? STAGE_PROTOCOLS[0]!;
  const cartonReady = activeIdx === checkpoints.length - 1;

  // Observe visibility so belt motion pauses off-screen
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => setInView(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Hands-off cycle across all 6 quality gates
  useEffect(() => {
    if (!isRunning || checkpoints.length === 0) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setTimeout(() => {
      setActiveIdx((prev) => (prev + 1) % checkpoints.length);
    }, 3800);

    return () => window.clearTimeout(timer);
  }, [activeIdx, checkpoints.length, isRunning]);

  const stepGate = (delta: number) => {
    setActiveIdx((prev) => (prev + delta + checkpoints.length) % checkpoints.length);
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      className="mt-10 space-y-5"
    >
      {/* 1. Continuous Production Inspection Belt (Stage 01 -> Stage 06 -> Sealed Carton) */}
      <div className="rounded-3xl border hairline-light bg-bone/85 px-3.5 py-3.5 sm:px-6">
        <div className="grid grid-cols-[1fr_auto] items-center gap-x-2 gap-y-3 md:flex md:justify-between md:gap-3">
          <div className="col-start-1 row-start-1 flex items-center gap-1.5 sm:gap-2 md:order-1">
            <span className="inline-flex h-2 w-2 shrink-0 rounded-full bg-coral" />
            <span className="text-[9.5px] font-semibold uppercase tracking-[0.1em] text-cerulean sm:text-[10px] sm:tracking-[0.16em]">
              Inspection Conveyor Belt
            </span>
          </div>

          <div
            className="col-span-2 row-start-2 flex items-center justify-center gap-1 sm:gap-2 md:order-2 md:flex-1"
            role="tablist"
            aria-label="Quality assurance conveyor checkpoints"
          >
            {checkpoints.map((gate, idx) => {
              const isActive = idx === activeIdx;
              const isPassed = idx < activeIdx;
              return (
                <div key={gate.stage} className="flex items-center gap-1 sm:gap-2">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Inspect ${gate.stage}: ${gate.title}`}
                    onClick={() => setActiveIdx(idx)}
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-semibold transition-all duration-300 sm:h-9 sm:w-9 ${
                      isActive
                        ? 'scale-105 bg-cerulean text-white ring-4 ring-coral/35'
                        : isPassed
                          ? 'bg-cerulean/85 text-white hover:bg-cerulean'
                          : 'border hairline-light bg-paper text-ash hover:border-cerulean/60 hover:text-ink'
                    }`}
                  >
                    {isPassed ? <Check className="h-3.5 w-3.5" strokeWidth={2.4} /> : `0${idx + 1}`}
                  </button>

                  {idx < checkpoints.length - 1 && (
                    <span className="relative h-[2px] w-3 overflow-hidden rounded-full bg-sand sm:w-6 md:w-8 lg:w-12">
                      {idx < activeIdx && (
                        <span className="absolute inset-0 bg-cerulean" />
                      )}
                      {idx === activeIdx && (
                        <svg viewBox="0 0 48 4" className="h-1 w-full" aria-hidden="true">
                          <line
                            x1="0"
                            y1="2"
                            x2="48"
                            y2="2"
                            stroke="#EF8557"
                            strokeWidth="2.5"
                            strokeDasharray="6 4"
                            className="animate-stitch-flow"
                          />
                        </svg>
                      )}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <div
            className={`col-start-2 row-start-1 inline-flex shrink-0 items-center gap-1 justify-self-end rounded-full border px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.1em] transition-colors sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-[10px] sm:tracking-[0.14em] md:order-3 ${
              cartonReady
                ? 'border-cerulean bg-cerulean text-white'
                : 'hairline-light bg-paper text-ash'
            }`}
          >
            <PackageCheck className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            <span>Carton Sealed</span>
          </div>
        </div>
      </div>

      {/* 2. Centerpiece Split Inspection Dossier (Instrument Bench + Pass Criteria) */}
      <div className="rounded-3xl border hairline-light bg-bone/85 p-4 sm:p-6">
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {/* Left: Illuminated QC Instrument Bench & Rotating Seal Stamp */}
          <div
            className="relative flex flex-col justify-between overflow-hidden rounded-2xl border hairline-light bg-paper p-5 lg:col-span-6"
            style={{
              backgroundImage:
                'radial-gradient(circle, rgba(34, 97, 146, 0.13) 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="whitespace-nowrap rounded-full bg-cerulean/10 px-2.5 py-1 font-mono text-[9px] font-semibold tracking-[0.12em] text-cerulean sm:px-3 sm:text-[10px] sm:tracking-[0.14em]">
                {activeProtocol.benchCode}
              </span>
              <span className="whitespace-nowrap rounded-full border hairline-light bg-bone px-2.5 py-1 font-mono text-[9px] font-semibold text-ash sm:px-3 sm:text-[10px]">
                {activeProtocol.tolerance}
              </span>
            </div>

            {/* Keyed Instrument Visual + Stamp Animation */}
            <div
              key={`qc-instrument-${activeIdx}`}
              className="animate-blueprint-in relative my-3 flex items-center justify-center rounded-2xl border hairline-light bg-bone/75 px-3 py-3"
            >
              <QcInstrumentDiagram stageIndex={activeIdx} />

              {/* Physical Atelier Rotating Stamp Seal */}
              <div
                aria-hidden="true"
                className="animate-seal-stamp pointer-events-none absolute -top-3 right-2 hidden h-20 w-20 items-center justify-center sm:flex"
              >
                <svg viewBox="0 0 100 100" className="h-20 w-20">
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="#F7F5F0"
                    fillOpacity="0.92"
                    stroke="#226192"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                    className="animate-qc-spin-slow"
                  />
                  <circle cx="50" cy="50" r="32" fill="none" stroke="#EF8557" strokeWidth="1.2" />
                  <text
                    x="50"
                    y="45"
                    textAnchor="middle"
                    fill="#226192"
                    fontSize="8.5"
                    fontWeight="700"
                    letterSpacing="1"
                  >
                    AQL 2.5
                  </text>
                  <text
                    x="50"
                    y="57"
                    textAnchor="middle"
                    fill="#EF8557"
                    fontSize="7.2"
                    fontWeight="700"
                    letterSpacing="0.8"
                  >
                    {activeProtocol.stampVerdict}
                  </text>
                </svg>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-ash">
              <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                <ShieldCheck className="h-3.5 w-3.5 text-cerulean" />
                Zero-bypass physical sign-off required
              </span>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-cerulean">
                Gate 0{activeIdx + 1} / 0{checkpoints.length}
              </span>
            </div>
          </div>

          {/* Right: Active Checkpoint Specification & Audit Protocol */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border hairline-light bg-paper p-5 sm:p-6 lg:col-span-6">
            <div key={`qc-detail-${activeIdx}`} className="animate-blueprint-in">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-cerulean px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
                  {activeGate.stage}
                </span>
                <span className="rounded-full bg-coral/20 px-3 py-1 text-[11px] font-semibold text-ink">
                  {activeGate.metric}
                </span>
              </div>

              <h4 className="mt-4 font-display text-2xl font-medium leading-snug text-ink sm:text-3xl">
                {activeGate.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-ash">{activeGate.detail}</p>

              <ul className="mt-4 space-y-2 border-t hairline-light pt-4">
                {activeProtocol.verificationPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2.5 text-xs leading-relaxed text-ink"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cerulean/10 text-cerulean">
                      <Check className="h-3 w-3" strokeWidth={2.4} />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive Controls & Hands-off Indicator */}
            <div className="mt-5 flex items-center justify-between gap-3 border-t hairline-light pt-4">
              <span className="text-[11px] text-ash">
                {manualPaused
                  ? 'Inspection belt paused'
                  : hoverPaused
                    ? 'Paused while inspecting'
                    : 'Auto-advancing across gates'}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepGate(-1)}
                  aria-label="Previous QC checkpoint"
                  className="flex h-8 w-8 items-center justify-center rounded-full border hairline-light bg-bone text-ink transition-colors hover:border-cerulean hover:text-cerulean"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setManualPaused((p) => !p)}
                  aria-label={manualPaused ? 'Resume belt auto-advance' : 'Pause belt auto-advance'}
                  className="flex h-8 w-8 items-center justify-center rounded-full border hairline-light bg-bone text-ink transition-colors hover:border-cerulean hover:text-cerulean"
                >
                  {manualPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => stepGate(1)}
                  aria-label="Next QC checkpoint"
                  className="flex h-8 w-8 items-center justify-center rounded-full border hairline-light bg-bone text-ink transition-colors hover:border-cerulean hover:text-cerulean"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {isRunning && (
              <span
                key={`qc-bar-${activeIdx}`}
                aria-hidden="true"
                className="animate-qc-progress absolute inset-x-0 bottom-0 h-0.5 bg-coral"
              />
            )}
          </div>
        </div>
      </div>

      {/* 3. Compact 6-Gate Filmstrip Selector (All Stages Always Accessible) */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {checkpoints.map((gate, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={gate.stage}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border p-3.5 text-left transition-all duration-300 ${
                isActive
                  ? '-translate-y-0.5 border-cerulean bg-bone shadow-sm'
                  : 'hairline-light bg-bone/55 opacity-85 hover:border-cerulean/55 hover:bg-bone hover:opacity-100'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-[10px]">
                <span
                  className={`font-semibold uppercase tracking-[0.14em] ${
                    isActive ? 'text-cerulean' : 'text-ash'
                  }`}
                >
                  {gate.stage}
                </span>
                <span className="rounded-full bg-paper px-2 py-0.5 font-semibold text-ash">
                  {gate.metric}
                </span>
              </div>

              <h5
                className={`mt-2.5 font-display text-base font-medium leading-snug ${
                  isActive ? 'text-cerulean' : 'text-ink'
                }`}
              >
                {gate.title}
              </h5>

              {isActive && isRunning && (
                <span
                  key={`tile-bar-${activeIdx}`}
                  aria-hidden="true"
                  className="animate-qc-progress absolute inset-x-0 bottom-0 h-0.5 bg-coral"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
