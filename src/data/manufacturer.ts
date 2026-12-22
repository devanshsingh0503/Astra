export interface GlanceStat {
  readonly label: string;
  readonly value: string;
  readonly sub: string;
  readonly accent?: boolean;
}

export interface AnimatedCounter {
  readonly id: string;
  readonly target: number;
  readonly prefix?: string;
  readonly suffix: string;
  readonly decimals?: number;
  readonly label: string;
  readonly sub: string;
}

export interface AdvantageItem {
  readonly code: string;
  readonly title: string;
  readonly description: string;
  readonly sourceTag: 'Atelier' | 'Scale' | 'Compliance';
}

export interface SpecialisationItem {
  readonly id: string;
  readonly group: 'Categories' | 'Models' | 'Ateliers';
  readonly badge: string;
  readonly title: string;
  readonly description: string;
  readonly image: string;
}

export interface ProductCategory {
  readonly slug: string;
  readonly name: string;
  readonly programme: string;
  readonly division: 'Woven Atelier' | 'Performance & Knit' | 'Outerwear & Uniform';
  readonly moq: string;
  readonly capacity: string;
  readonly gsmRange: string;
  readonly leadTime: string;
  readonly fabrics: readonly string[];
  readonly finishes: readonly string[];
  readonly image: string;
  readonly description: string;
}

export interface ProcessStage {
  readonly step: string;
  readonly title: string;
  readonly tat: string;
  readonly description: string;
}

export interface FastTrackPhase {
  readonly phase: string;
  readonly tat: string;
  readonly title: string;
  readonly subtitle: string;
  readonly checklist: readonly string[];
  readonly note: string;
}

export interface QualityCheckpoint {
  readonly stage: string;
  readonly title: string;
  readonly metric: string;
  readonly detail: string;
}

export interface FabricFinishSpec {
  readonly id: string;
  readonly name: string;
  readonly category: 'Performance' | 'Protection' | 'Hand-Feel & Wash';
  readonly standard: string;
  readonly substrates: string;
  readonly gsmWindow: string;
  readonly washDurability: string;
  readonly summary: string;
  readonly applications: readonly string[];
}

export interface DepartmentTourItem {
  readonly id: number;
  readonly name: string;
  readonly hub: 'Noida Atelier' | 'Ludhiana Knit Mill' | 'Central QC Lab';
  readonly kpi: string;
  readonly description: string;
  readonly image: string;
}

export interface ClientLogo {
  readonly name: string;
  readonly region: string;
  readonly logo?: string;
}

export interface TestimonialItem {
  readonly id: string;
  readonly programme: string;
  readonly quote: string;
  readonly author: string;
  readonly role: string;
  readonly brand: string;
  readonly metric: string;
}

export interface BuyerDeckResource {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly format: string;
  readonly size: string;
  readonly highlights: readonly string[];
}

export interface FaqItem {
  readonly q: string;
  readonly a: string;
}

export interface InsightArticle {
  readonly id: string;
  readonly tag: string;
  readonly readTime: string;
  readonly date: string;
  readonly title: string;
  readonly excerpt: string;
  readonly image: string;
  readonly keyTakeaways: readonly string[];
}

export interface JerseyChapter {
  readonly id: string;
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly accentWord: string;
  readonly body: string;
  readonly specs: readonly { readonly k: string; readonly v: string }[];
}

export interface JerseyColorway {
  readonly id: string;
  readonly name: string;
  readonly hex: string;
  readonly tintHex: string;
  readonly rimHex: string;
  readonly pantone: string;
  readonly fabricNote: string;
}

export interface TextileFinishPreset {
  readonly id: string;
  readonly label: string;
  readonly gsm: string;
  readonly roughnessBias: number;
  readonly metalnessBias: number;
  readonly sheenIntensity: number;
  readonly detail: string;
}

export const SITE_META = {
  brand: 'ASTRA APPAREL',
  tagline: 'Private Label Apparel & Technical Knitwear Manufacturer',
  established: '1995 — 2026',
  hubs: 'Noida NCR · Ludhiana, India',
  noidaAddress: 'D-73 Sector-2, Noida 201301, NCR, India',
  ludhianaAddress: '270-A, Industrial Area-A, Ludhiana 141003, Punjab, India',
  phone: '+91 98733 90038',
  whatsapp: '919873390038',
  email: 'merchandising@astraapparel.in',
  monthlyCapacity: '65,000+',
  annualCapacity: '7,80,000+',
  onTimeRate: '98.4%',
  defectRate: '<0.4%',
} as const;

export const ETHICS_TYPEWRITER_STRINGS: readonly string[] = [
  '100% GOTS Organic & SEDEX Approved.',
  'Direct Factory Sourcing, Zero Middlemen.',
  'Fair Wages & Women-Led Sewing Floors.',
  'Zero Child Labour Policy.',
  '7 to 14 Day Sample Turnaround.',
];

export const JERSEY_CHAPTERS: readonly JerseyChapter[] = [
  {
    id: 'chapter-silhouette',
    index: '01 / 04',
    eyebrow: '3D Sample Verification',
    title: 'Cut-and-Sew Knitwear &',
    accentWord: 'Sublimation',
    body: 'Every jersey and knit programme starts with pattern block verification before bulk cutting. Rotate through the sample as you scroll to inspect collar rib binding, raglan sleeve drape, and breathable knit weight.',
    specs: [
      { k: 'Fabric Weight', v: '185 GSM Micro-Pique' },
      { k: 'Sample Time', v: '7–14 Days Physical' },
      { k: 'Minimum Order', v: '300–500 Pcs / Style' },
    ],
  },
  {
    id: 'chapter-crest',
    index: '02 / 04',
    eyebrow: 'Front Elevation & Print',
    title: 'High-Fastness Dye &',
    accentWord: 'Embellishment',
    body: 'Reactive sublimation, discharge screen printing, satin-stitch woven crests, and heat-applied lettering hold colour clarity across 50+ commercial washes without cracking or bleed.',
    specs: [
      { k: 'Wash Fastness', v: 'ISO 105-C06 Grade 4.5' },
      { k: 'Print Options', v: 'Sublimation · Screen · Flock' },
      { k: 'Custom Trims', v: 'Rib Collars, Labels & Tapes' },
    ],
  },
  {
    id: 'chapter-seams',
    index: '03 / 04',
    eyebrow: '360° Seam Construction',
    title: 'Flatlock Stitching &',
    accentWord: 'Pattern Accuracy',
    body: 'Rear panel mesh ventilation, 4-needle 6-thread flatlock seams, and CAD marker grading minimise fabric off-cuts while holding 99% measurement accuracy on the first proto sample.',
    specs: [
      { k: 'Stitching', v: '4-Needle Flatlock & Single Needle' },
      { k: 'Quality Gate', v: 'AQL 2.5 · 6 Checkpoints' },
      { k: 'Pattern Archive', v: '3,000+ Base Blocks' },
    ],
  },
  {
    id: 'chapter-lab',
    index: '04 / 04',
    eyebrow: 'Colourways & Fabric Finishes',
    title: 'Select Dye Lot &',
    accentWord: 'Surface Wash',
    body: 'Drag directly on the sample to inspect every seam at 360°, compare dyed colourways, and preview hand-feel finishes across dry-fit micro-pique, silicone wash, and raw organic cotton.',
    specs: [
      { k: 'Treatments', v: 'DWR · UV 50+ · Antimicrobial' },
      { k: 'Certifications', v: 'SEDEX · GOTS · OEKO-TEX' },
      { k: 'Export Terms', v: 'FOB · CIF · DDP Worldwide' },
    ],
  },
];

export const JERSEY_COLORWAYS: readonly JerseyColorway[] = [
  {
    id: 'heritage-crimson',
    name: 'Heritage Crimson',
    hex: '#A8121B',
    tintHex: '#FFFFFF',
    rimHex: '#EF8557',
    pantone: 'PANTONE 186 C',
    fabricNote: 'Original crimson reactive sublimation on optical white yarn',
  },
  {
    id: 'royal-atelier',
    name: 'Cerulean Blue',
    hex: '#226192',
    tintHex: '#93C5FD',
    rimHex: '#226192',
    pantone: 'PANTONE 7691 C',
    fabricNote: 'Industrial cerulean reactive-dyed micro-mesh with UV 50+ finish',
  },
  {
    id: 'terracotta-coral',
    name: 'Terracotta Coral',
    hex: '#EF8557',
    tintHex: '#FDE68A',
    rimHex: '#EF8557',
    pantone: 'PANTONE 1645 C',
    fabricNote: 'Warm copper-coral pigment-dyed athletic interlock knit',
  },
  {
    id: 'obsidian-pitch',
    name: 'Carbon Black',
    hex: '#22252A',
    tintHex: '#64748B',
    rimHex: '#226192',
    pantone: 'PANTONE Black 6 C',
    fabricNote: 'Enzyme-washed carbon black athletic jersey interlock',
  },
  {
    id: 'champagne-bone',
    name: 'Limestone Ecru',
    hex: '#D6CFC2',
    tintHex: '#EAE6DE',
    rimHex: '#EF8557',
    pantone: 'PANTONE Warm Gray 2 C',
    fabricNote: 'Unbleached GOTS organic knit in raw limestone tone',
  },
];

export const TEXTILE_FINISH_PRESETS: readonly TextileFinishPreset[] = [
  {
    id: 'micro-pique',
    label: 'Dry-Fit Micro-Pique',
    gsm: '185 GSM',
    roughnessBias: 0.72,
    metalnessBias: 0.06,
    sheenIntensity: 0.35,
    detail: 'Breathable honeycomb knit with capillary moisture wicking and clean drape.',
  },
  {
    id: 'silicone-wash',
    label: 'Silicone Soft-Wash',
    gsm: '220 GSM',
    roughnessBias: 0.56,
    metalnessBias: 0.1,
    sheenIntensity: 0.55,
    detail: 'Bio-polished enzyme and silicone finish for smooth hand-feel and low pilling.',
  },
  {
    id: 'raw-organic',
    label: 'Raw GOTS Cotton',
    gsm: '240 GSM',
    roughnessBias: 0.94,
    metalnessBias: 0.0,
    sheenIntensity: 0.15,
    detail: 'Matte combed organic cotton jersey with zero optical brighteners and dry hand.',
  },
];

export const GLANCE_STATS: readonly GlanceStat[] = [
  { label: 'Combined Heritage', value: '30+ Yrs', sub: 'Ludhiana 1995 · Noida 2008' },
  { label: 'Monthly Capacity', value: '65,000+', sub: 'Woven, Knit & Sportswear' },
  { label: 'Annual Output', value: '7,80,000', sub: 'Garments exported yearly' },
  { label: 'Sampling Time', value: '7 – 14 Days', sub: '99% first-sample tech accuracy', accent: true },
  { label: 'Ready Patterns', value: '3,000+', sub: 'Base blocks across 12 categories' },
  { label: 'Workforce', value: '350+', sub: 'In-house tailors, CAD & QC staff' },
  { label: 'Certifications', value: 'SEDEX · GOTS', sub: 'Ethical, fair-wage & audited' },
  { label: 'Export Markets', value: '5 Continents', sub: 'USA, EU, UK, Canada, UAE, SA' },
  { label: 'Standard MOQ', value: '300 – 500', sub: 'Capsule trials to bulk scale' },
  { label: 'Defect Benchmark', value: '< 0.4%', sub: 'AQL 2.5 across 6 QC stages', accent: true },
];

export const ANIMATED_COUNTERS: readonly AnimatedCounter[] = [
  { id: 'brands', target: 2400, suffix: '+', label: 'Brands Supplied', sub: 'Fashion labels, sportswear & retail chains' },
  { id: 'patterns', target: 3000, suffix: '+', label: 'Ready Patterns', sub: 'Graded blocks to speed product launch' },
  { id: 'grade', target: 100, suffix: '%', label: 'A-Grade Yarns & Dyes', sub: 'Tested incoming mill lots' },
  { id: 'ontime', target: 98.4, decimals: 1, suffix: '%', label: 'On-Time Dispatch', sub: 'FOB, CIF & DDP sea/air freight' },
  { id: 'defect', target: 0.4, prefix: '<', decimals: 1, suffix: '%', label: 'Minor Defect Rate', sub: 'Inline roving & AQL 2.5 inspection' },
];

export const BUYER_ADVANTAGES: readonly AdvantageItem[] = [
  { code: '01', title: 'Direct Factory, Zero Brokers', description: 'Work directly with our Noida and Ludhiana production floors. No buying-agent markups or middleman delays.', sourceTag: 'Scale' },
  { code: '02', title: 'Strict IP & NDA Confidentiality', description: 'Your tech packs and grading specs stay strictly internal, never circulated to outside jobbers.', sourceTag: 'Compliance' },
  { code: '03', title: 'Flexible Capsule MOQs', description: 'Begin boutique runs from 300–500 pcs per style and scale smoothly into 50,000+ pc retail volumes.', sourceTag: 'Atelier' },
  { code: '04', title: '7–14 Day Rapid Sampling', description: '99% first-sample measurement accuracy from your tech pack through in-house CAD pattern masters.', sourceTag: 'Atelier' },
  { code: '05', title: '3,000+ Ready Pattern Blocks', description: 'Shorten development lead times with proven base blocks for jerseys, dresses, shirts, hoodies, and activewear.', sourceTag: 'Scale' },
  { code: '06', title: '100+ Custom Fabric Options', description: 'Single jersey, French terry, interlock, cotton voile, linen, bamboo, recycled poly, and GOTS organic yarns.', sourceTag: 'Scale' },
  { code: '07', title: 'Technical & Chemical Finishes', description: 'DWR water resistance, UV 50+ protection, silver antimicrobial, fire retardant, and enzyme/acid washes.', sourceTag: 'Scale' },
  { code: '08', title: '1:1 Dedicated Merchandiser', description: 'One accountable merchandiser coordinates lab-dips, fit approvals, inline QC, and container booking.', sourceTag: 'Atelier' },
  { code: '09', title: 'SEDEX & GOTS Audited Floors', description: 'Verified fair wages, women empowerment across supervisory tiers, safe ventilation, and zero child labour.', sourceTag: 'Compliance' },
  { code: '10', title: '6-Stage AQL 2.5 Quality Gate', description: '4-point fabric roll audit, pre-cut bit checks, 30-min inline checks, 100% end-line & third-party readiness.', sourceTag: 'Compliance' },
  { code: '11', title: 'Custom Trims & Retail Packing', description: 'Woven main labels, embossed hardware, hangtags, RFID barcodes, polybags, and export cartons to spec.', sourceTag: 'Atelier' },
  { code: '12', title: 'Door-to-Door Global Logistics', description: 'FOB Nhava Sheva, FCA New Delhi Air, CIF, or DDP straight to your warehouse with all export docs handled.', sourceTag: 'Scale' },
];

export const SPECIALISATIONS: readonly SpecialisationItem[] = [
  { id: 'sp-jerseys', group: 'Categories', badge: '3D Fit Verified', title: 'Sublimated & Retro Jerseys', description: 'Micro-pique, jacquard mesh, and interlock teamwear with woven crests and wash-fast prints.', image: '/images/ng-sportswear.jpg' },
  { id: 'sp-dresses', group: 'Categories', badge: 'Woven Atelier', title: "Women's Dresses & Resort", description: 'Day, resort, cocktail, and evening silhouettes from airy cotton voile to hand-embroidered silk.', image: '/images/hero-atelier.avif' },
  { id: 'sp-shirts', group: 'Categories', badge: 'Precision Tailoring', title: "Men's & Women's Woven Shirts", description: 'Single-needle 18-SPI stitching, fused collars, split yokes, and shell buttons.', image: '/images/cat-mens-shirts.avif' },
  { id: 'sp-active', group: 'Categories', badge: 'Performance Knit', title: 'Activewear & Heavy Fleece', description: 'Flatlock compression gear, yoga sets, heavyweight GOTS hoodies, and insulated jackets.', image: '/images/ng-fleece-jacket.webp' },
  { id: 'sp-uniforms', group: 'Categories', badge: 'Workwear', title: 'Corporate & Medical Uniforms', description: 'Antimicrobial scrubs, hospitality suiting, and high-durability industrial workwear.', image: '/images/ng-uniforms.jpg' },
  { id: 'sp-pl', group: 'Models', badge: 'Private Label', title: 'Full-Package Private Label', description: 'Complete IP privacy with your labels, hangtags, swing tickets, and retail packaging.', image: '/images/hero-craft.avif' },
  { id: 'sp-oem', group: 'Models', badge: 'OEM', title: 'OEM Contract Manufacturing', description: 'Exact production to buyer tech packs, POM tolerances, and graded size charts.', image: '/images/about-studio.avif' },
  { id: 'sp-odm', group: 'Models', badge: 'ODM', title: 'ODM Seasonal Library', description: 'Select from 3,000+ ready silhouettes customised with your fabrics, prints, and trims.', image: '/images/atelier-odm.avif' },
  { id: 'sp-emb', group: 'Ateliers', badge: 'Embroidery', title: 'Schiffli & Hand Embroidery', description: 'Multi-head Schiffli, computer embroidery, mirror-work, cutdana, and chenille patches.', image: '/images/atelier-embroidery.avif' },
  { id: 'sp-print', group: 'Ateliers', badge: 'Printing', title: 'Sublimation, Screen & Block', description: 'Reactive digital, discharge, puff, silicone gel, hand-block, and roll-to-roll sublimation.', image: '/images/atelier-printing.avif' },
  { id: 'sp-wash', group: 'Ateliers', badge: 'Wet Processing', title: 'Garment Dye & Special Washes', description: 'Enzyme bio-polish, pigment garment dye, acid/stone wash, silicone softening, and tie-dye.', image: '/images/atelier-washing.avif' },
  { id: 'sp-qc', group: 'Ateliers', badge: 'Quality & Pack', title: 'AQL 2.5 QC & Export Packing', description: 'Needle detection, steam tunnel finishing, barcode tagging, and export-grade carton sealing.', image: '/images/atelier-packing.avif' },
];

export const PRODUCT_CATEGORIES: readonly ProductCategory[] = [
  {
    slug: 'athletic-jerseys',
    name: 'Performance & Retro Jerseys',
    programme: 'Athletic Knit',
    division: 'Performance & Knit',
    moq: '300 pcs',
    capacity: '18,000 / mo',
    gsmRange: '160 – 240 GSM',
    leadTime: '30 – 45 Days',
    fabrics: ['Micro-Pique Polyester', 'Jacquard Breathable Mesh', 'Combed Cotton Interlock'],
    finishes: ['Dry-Fit Wicking', 'Sublimation Lock', 'Anti-Odour Silver Ion'],
    image: '/images/ng-sportswear.jpg',
    description: 'Custom football, athletic, and retro lifestyle jerseys with raglan sleeves, rib-knit collars, and woven or heat-applied crests.',
  },
  {
    slug: 'womens-dresses',
    name: "Women's Resort & Evening Dresses",
    programme: 'Signature Woven',
    division: 'Woven Atelier',
    moq: '500 pcs',
    capacity: '10,000 / mo',
    gsmRange: '85 – 190 GSM',
    leadTime: '45 – 55 Days',
    fabrics: ['Organic Cotton Voile', 'Lenzing Ecovero Viscose', 'Silk Habotai & Linen'],
    finishes: ['Enzyme Soft-Wash', 'Schiffli Embroidery', 'Hand Block Print'],
    image: '/images/hero-atelier.avif',
    description: 'Resort maxis to tailored cocktail dresses with concealed zippers, French seams, and custom embroidery.',
  },
  {
    slug: 'mens-tailored-shirts',
    name: "Precision Men's Shirts",
    programme: 'Single-Needle Tailoring',
    division: 'Woven Atelier',
    moq: '500 pcs',
    capacity: '8,000 / mo',
    gsmRange: '110 – 175 GSM',
    leadTime: '45 Days',
    fabrics: ['Supima Poplin', 'Flax Linen', 'Oxford & Bamboo Blend'],
    finishes: ['Liquid Ammonia Finish', 'Easy-Care Press', 'Garment Wash'],
    image: '/images/cat-mens-shirts.avif',
    description: 'Split-yoke construction, 18-SPI single-needle seams, fused interlining collars, and genuine shell buttons.',
  },
  {
    slug: 'hoodies-fleece',
    name: 'GOTS Hoodies & Sherpa Fleece',
    programme: 'Heavyweight Knit',
    division: 'Outerwear & Uniform',
    moq: '300 pcs',
    capacity: '15,000 / mo',
    gsmRange: '320 – 520 GSM',
    leadTime: '35 – 50 Days',
    fabrics: ['100% GOTS Organic French Terry', 'Brushed 3-End Fleece', 'High-Pile Sherpa'],
    finishes: ['Acid / Vintage Wash', 'Puff & Chenille Applique', 'Pre-Shrunk Sanforized'],
    image: '/images/ng-fleece-jacket.webp',
    description: 'Drop-shoulder streetwear hoodies, zip-fleece jackets, and heavyweight sweats built with low-shrinkage ring-spun yarns.',
  },
  {
    slug: 'womens-tops-shirts',
    name: "Women's Blouses & Shirts",
    programme: 'High-Volume Woven',
    division: 'Woven Atelier',
    moq: '500 pcs',
    capacity: '12,000 / mo',
    gsmRange: '90 – 160 GSM',
    leadTime: '40 – 50 Days',
    fabrics: ['Cotton Cambric', 'Tencel Lyocell', 'Crinkle Gauze & Satin'],
    finishes: ['Pin-Tuck Detailing', 'Smocking & Lace Trim', 'Silicone Wash'],
    image: '/images/ng-ladies-shirt.jpg',
    description: 'Woven blouses, poplin shirting, and embroidered separates tailored for European and North American retail programmes.',
  },
  {
    slug: 'uniforms-workwear',
    name: 'Corporate, Hospitality & Medical Uniforms',
    programme: 'Technical Workwear',
    division: 'Outerwear & Uniform',
    moq: '300 pcs',
    capacity: '14,000 / mo',
    gsmRange: '170 – 310 GSM',
    leadTime: '35 – 45 Days',
    fabrics: ['Polycotton Ripstop Twill', '4-Way Stretch Spandex', 'FR Treated Canvas'],
    finishes: ['Antimicrobial Shield', 'Stain & Fluid Repellent', 'Fire Retardant EN ISO'],
    image: '/images/ng-uniforms.jpg',
    description: 'Industrial-wash tested medical scrubs, hospitality uniforms, and durable utility workwear.',
  },
  {
    slug: 'tunics-beachwear',
    name: 'Tunics, Kaftans & Beachwear',
    programme: 'Resort Capsule',
    division: 'Woven Atelier',
    moq: '400 pcs',
    capacity: '8,000 / mo',
    gsmRange: '75 – 140 GSM',
    leadTime: '40 Days',
    fabrics: ['Double Cotton Gauze', 'Modal Muslin', 'Crochet & Mulmul'],
    finishes: ['UV 50+ Sun Guard', 'Tassel & Shell Trim', 'Digital Resort Print'],
    image: '/images/cat-beachwear.avif',
    description: 'Lightweight resort cover-ups, embroidered tunics, and breathable beachwear crafted in natural fibres.',
  },
  {
    slug: 'skirts-coord-sets',
    name: 'Skirts, Jumpsuits & Co-ord Sets',
    programme: 'Matched Sets',
    division: 'Woven Atelier',
    moq: '500 pcs',
    capacity: '9,000 / mo',
    gsmRange: '120 – 260 GSM',
    leadTime: '45 Days',
    fabrics: ['Linen-Cotton Slub', 'Pleated Crepe', 'Organic Jersey Knit'],
    finishes: ['Knife Pleating', 'Contrast Piping', 'Bio-Enzyme Softener'],
    image: '/images/cat-skirts.avif',
    description: 'Coordinated co-ord sets, tiered maxi skirts, and tailored jumpsuits shade-matched across woven and knit fabric lots.',
  },
];

export const FAST_TRACK_PHASES: readonly FastTrackPhase[] = [
  {
    phase: 'Step 01 · Blueprint',
    tat: '1 Week TAT',
    title: 'Designs, Tech Packs & Fabric Sourcing',
    subtitle: 'Confidential review of your sketches, POM measurements, fabrics, and trim specs.',
    checklist: [
      'Direct merchandiser feasibility & transparent FOB costing in 24 hrs',
      '100+ custom fabric swatches & lab-dip colour approvals',
      'Custom woven labels, zippers, buttons & print strike-offs',
    ],
    note: 'Tech packs stay strictly confidential under NDA with zero outside subcontracting.',
  },
  {
    phase: 'Step 02 · Sampling',
    tat: '2 Weeks TAT',
    title: 'Pattern Fitting, Proto & PP Samples',
    subtitle: 'Physical sample sewing, fit inspection, size grading, and pre-production approval.',
    checklist: [
      'CAD-graded size blocks with 99% first-sample measurement accuracy',
      'Proto, Fit, Size Set, and sealed Pre-Production (PP) sign-off',
      'Minor fit or wash adjustments completed cleanly before bulk cutting',
    ],
    note: 'Physical samples dispatched globally via DHL and FedEx Express.',
  },
  {
    phase: 'Step 03 · Dispatch',
    tat: '4–6 Weeks TAT',
    title: 'Bulk Production & Door-to-Door Freight',
    subtitle: 'Single-piece-flow sewing, 6-stage AQL 2.5 audit, and air or sea dispatch.',
    checklist: [
      'Batch tracking from 4-point fabric inspection to needle detection',
      'Retail-ready barcoding, hangers, polybags, and master cartons',
      'FOB Nhava Sheva, CIF, or DDP delivered directly to your warehouse',
    ],
    note: '98.4% on-time dispatch record across 5 continents.',
  },
];

export const ELEVEN_PROCESS_STAGES: readonly ProcessStage[] = [
  { step: '01', title: 'Fashion Brief & NDA', tat: 'Day 1', description: 'Share mood boards, target FOB price, and tech packs under mutual IP confidentiality.' },
  { step: '02', title: 'Fit & Construction Review', tat: 'Days 2–3', description: 'Silhouettes reviewed for stitch feasibility, shrinkage allowance, and pattern blocking.' },
  { step: '03', title: 'Fabric & Trim Sourcing', tat: 'Days 3–7', description: 'Mill swatches, dye lab-dips, and trim samples prepared and couriered.' },
  { step: '04', title: 'CAD Pattern Grading', tat: 'Week 1', description: 'Marker optimization and base pattern grading across all requested sizes.' },
  { step: '05', title: 'Proto & PP Sampling', tat: 'Days 7–14', description: 'Proto, fit, size-set, and pre-production samples stitched in-house.' },
  { step: '06', title: 'Buyer Sign-Off', tat: 'Week 3', description: 'Physical sample review with every measurement or wash note logged before bulk.' },
  { step: '07', title: '4-Point Fabric Audit', tat: 'Week 4', description: '100% incoming roll inspection for GSM, shrinkage, shade continuity, and weave flaws.' },
  { step: '08', title: 'Bulk Single-Piece Flow', tat: 'Weeks 4–7', description: 'Dedicated sewing lines with 30-minute inline roving QC checkpoints.' },
  { step: '09', title: 'AQL 2.5 Final Audit', tat: 'Week 7', description: '100% end-of-line measurement verification plus AQL 2.5 statistical carton audit.' },
  { step: '10', title: 'Retail-Ready Packing', tat: 'Week 8', description: 'Steam finishing, hangtags, RFID barcodes, polybags, and drop-tested cartons.' },
  { step: '11', title: 'Global Port / DDP Delivery', tat: 'On Date', description: 'BL, Certificate of Origin, and commercial invoices completed for sea or air shipping.' },
];

export const QUALITY_CHECKPOINTS: readonly QualityCheckpoint[] = [
  { stage: 'Stage 01', title: '4-Point Fabric Roll Inspection', metric: '100% Rolls', detail: 'Shade-band grouping, GSM calibration, shrinkage, and tensile strength check.' },
  { stage: 'Stage 02', title: 'Pre-Cut Bit & Wash Approval', metric: 'Zero Skew', detail: 'Mock panels washed and pressed prior to spreading to prevent post-wash twisting.' },
  { stage: 'Stage 03', title: 'Inline Stitching Roving QC', metric: 'Every 30 Min', detail: 'Traffic-light inspection cards at each sewing station to catch stitch errors early.' },
  { stage: 'Stage 04', title: '100% End-of-Line Table Check', metric: '100% Pieces', detail: 'Full POM measurement checks, seam tension checks, spotting, and thread trimming.' },
  { stage: 'Stage 05', title: 'AQL 2.5 Statistical Sampling', metric: '<0.4% Defect', detail: 'International Level-II AQL 2.5 major / 4.0 minor random final inspection.' },
  { stage: 'Stage 06', title: 'Metal Detection & Third-Party Audit', metric: 'SEDEX · SGS', detail: 'Calibrated needle-detector belt plus full readiness for SGS, Intertek, or BV.' },
];

export const FABRIC_FINISHES: readonly FabricFinishSpec[] = [
  {
    id: 'fin-dwr',
    name: 'Water-Repellent (PFC-Free DWR)',
    category: 'Protection',
    standard: 'AATCC 22 Spray Rating 90+',
    substrates: 'Recycled Poly, Ripstop Nylon, Fleece, Cotton Twill',
    gsmWindow: '140 – 380 GSM',
    washDurability: '30+ Home Launderings',
    summary: 'Hydrophobic finish causing water and sleet to bead cleanly off technical shells, ski suits, and outdoor jackets without blocking breathability.',
    applications: ['Insulated Ski Suits', 'Track & Training Shells', 'Outdoor Workwear'],
  },
  {
    id: 'fin-wicking',
    name: 'Dry-Fit Moisture Wicking',
    category: 'Performance',
    standard: 'AATCC 195 Rapid Transport',
    substrates: 'Micro-Pique, Jacquard Mesh, Poly-Spandex Interlock',
    gsmWindow: '135 – 220 GSM',
    washDurability: '50+ Athletic Washes',
    summary: 'Hydrophilic yarn treatment draws moisture across the outer knit face for fast evaporation during athletic and match play.',
    applications: ['Football & Retro Jerseys', 'Yoga & Compression Sets', 'Running Singlets'],
  },
  {
    id: 'fin-antimicrobial',
    name: 'Silver-Ion Antimicrobial & Anti-Odour',
    category: 'Protection',
    standard: 'ISO 20743 / ASTM E2149',
    substrates: 'Combed Cotton, Bamboo Viscose, Poly-Cotton Scrubs',
    gsmWindow: '150 – 280 GSM',
    washDurability: '50+ Industrial Cycles',
    summary: 'Non-leaching silver-ion protection reducing odour-causing bacteria across medical scrubs, hospitality uniforms, and active base layers.',
    applications: ['Medical Scrubs & Lab Coats', 'Hospitality Uniforms', 'Gym & Sports Kits'],
  },
  {
    id: 'fin-uv',
    name: 'UV 50+ Solar Protection',
    category: 'Protection',
    standard: 'AS/NZS 4399 UPF 50+',
    substrates: 'Nylon-Elastane, Tight-Weave Poplin, Resort Linen',
    gsmWindow: '110 – 230 GSM',
    washDurability: 'Permanent Yarn-Level',
    summary: 'Blocks over 98% of UVA/UVB rays while keeping lightweight breathability for resortwear, equestrian shirts, and outdoor sport.',
    applications: ['Resort & Swim Cover-Ups', 'Equestrian & Golf Polos', 'Outdoor Kits'],
  },
  {
    id: 'fin-fr',
    name: 'Fire-Retardant & Stain Shield',
    category: 'Protection',
    standard: 'EN ISO 11612 / NFPA 2112',
    substrates: 'Heavy Cotton Twill, Aramid Blends, Industrial Canvas',
    gsmWindow: '240 – 360 GSM',
    washDurability: '100+ Commercial Washes',
    summary: 'Self-extinguishing flame resistance combined with soil-release chemistry for aviation, energy, and industrial protective uniforms.',
    applications: ['Industrial Coveralls', 'Engineering Workwear', 'Aviation Crew Uniforms'],
  },
  {
    id: 'fin-enzyme',
    name: 'Enzyme, Silicone, Stone & Acid Washes',
    category: 'Hand-Feel & Wash',
    standard: 'ZDHC MRSL Compliant',
    substrates: 'GOTS French Terry, Denim, Poplin, Slub Jersey',
    gsmWindow: '95 – 520 GSM',
    washDurability: 'Permanent Garment Finish',
    summary: 'Bio-polishing removes surface fuzz to prevent pilling, while silicone, stone, and vintage acid baths create boutique softness and tone.',
    applications: ['Vintage Washed Hoodies', 'Resort Dresses', 'Supima Men’s Shirts'],
  },
];

export const FACTORY_DEPARTMENTS: readonly DepartmentTourItem[] = [
  { id: 1, name: 'Design & Tech Pack Studio', hub: 'Noida Atelier', kpi: '24h Feasibility Review', description: 'Mood boards, Pantone colour standards, and tech pack specification before sampling begins.', image: '/images/about-studio.avif' },
  { id: 2, name: 'Pattern Engineering & Archive', hub: 'Ludhiana Knit Mill', kpi: '3,000+ Base Blocks', description: 'Master pattern cutters grading multi-region sizing (US, EU, UK, AU) with high marker yield.', image: '/images/factory-tour.avif' },
  { id: 3, name: 'Rapid Sampling Cell', hub: 'Noida Atelier', kpi: '7–14 Day Proto TAT', description: 'Dedicated sample tailors converting sketches and tech packs into courier-ready physical protos.', image: '/images/hero-craft.avif' },
  { id: 4, name: '4-Point Fabric Inspection Lab', hub: 'Central QC Lab', kpi: '100% Roll Audit', description: 'Illuminated inspection frames checking shade continuity, GSM weight, shrinkage, and weave defects.', image: '/images/quality-lab.avif' },
  { id: 5, name: 'Spreading & Cutting Floor', hub: 'Ludhiana Knit Mill', kpi: '±0.5mm Cut Tolerance', description: 'Tension-free automated spreading tables with straight-knife and band-knife cutting.', image: '/images/ng-factory-floor.jpg' },
  { id: 6, name: 'Single-Piece Flow Stitching', hub: 'Noida Atelier', kpi: 'Juki · Brother · Pegasus', description: 'Dedicated woven and 4-needle flatlock knit lines staffed by trained, fairly compensated tailors.', image: '/images/ng-ethical-women.jpg' },
  { id: 7, name: 'Embroidery, Print & Wash House', hub: 'Central QC Lab', kpi: 'ZDHC Dye Compliant', description: 'In-house Schiffli, multi-head embroidery, sublimation calendars, and closed-loop bio-wash drums.', image: '/images/atelier-embroidery.avif' },
  { id: 8, name: 'Finishing & Quality Assurance', hub: 'Central QC Lab', kpi: 'AQL 2.5 Standard', description: 'Dust-free steam pressing, automatic thread suction, needle detection, and 6-stage final audit.', image: '/images/atelier-washing.avif' },
  { id: 9, name: 'Retail Packing & Export Dispatch', hub: 'Central QC Lab', kpi: 'FOB · CIF · DDP', description: 'SKU barcode verification, custom cartons, and container loading to Nhava Sheva and New Delhi Air.', image: '/images/atelier-packing.avif' },
];

export const CLIENT_LOGOS: readonly ClientLogo[] = [
  { name: 'New Balance', region: 'Global Sportswear', logo: '/logos/new-balance.png' },
  { name: 'Nordstrom', region: 'USA Department Store', logo: '/logos/nordstrom.png' },
  { name: 'Carrefour', region: 'Europe Retail', logo: '/logos/carrefour.png' },
  { name: 'Burlington', region: 'North America Retail', logo: '/logos/burlington.png' },
  { name: 'Instrmntl', region: 'UK Design', logo: '/logos/instrmntl.png' },
  { name: 'Ecoequestrian', region: 'Technical Equestrian', logo: '/logos/ecoequestrian.png' },
  { name: 'Bulforio', region: 'Europe Menswear', logo: '/logos/bulforio.png' },
  { name: 'Drip Galore', region: 'Streetwear Label', logo: '/logos/drip-galore.png' },
  { name: 'Reesheh', region: 'Resort & Fashion', logo: '/logos/reesheh.png' },
  { name: 'Honour', region: 'Private Label', logo: '/logos/honour.png' },
  { name: 'The Gimnasio', region: 'Athletic Club', logo: '/logos/zero-tolerance.png' },
  { name: 'Evemen', region: 'Contemporary Label', logo: '/logos/dou.png' },
];

export const GLOBAL_RETAIL_PARTNERS: readonly { readonly name: string; readonly country: string }[] = [
  { name: 'Mr Price Sport', country: 'South Africa' },
  { name: 'Urban Outfitters', country: 'United States' },
  { name: 'Simons', country: 'Canada' },
  { name: 'Conte of Florence', country: 'Italy' },
  { name: 'Holland House', country: 'Netherlands' },
  { name: 'Blue Star Group', country: 'Argentina' },
  { name: 'Full Circle Trends', country: 'United States' },
  { name: 'Giorgio Kauten', country: 'Italy' },
];

export const TESTIMONIALS: readonly TestimonialItem[] = [
  {
    id: 't1',
    programme: 'Certified GOTS Organic Hoodies',
    quote: 'Garments were of exceptional quality and they were able to oblige my need for 100% organic GOTS certified fabric. Despite tight external timelines, they manufactured and shipped every garment on schedule for our launch event.',
    author: 'James Norman',
    role: 'Founder',
    brand: 'Generous Apparel',
    metric: '100% GOTS Certified · On-Time Delivery',
  },
  {
    id: 't2',
    programme: 'Insulated Ski Suits',
    quote: 'Recommended to us by one of our buyers as a top Indian manufacturer for complex garments. We placed our most technically demanding ski suit order with them and they executed every stage cleanly and on time.',
    author: 'Sarah Jackson',
    role: 'Co-Founder',
    brand: 'SkiSkat Alpine',
    metric: 'Complex Outerwear · DWR Seam-Sealed',
  },
  {
    id: 't3',
    programme: 'Printed T-Shirts & Knitwear',
    quote: 'A wonderful experience working with their team. They got the first sample right on the very first attempt and delivered bulk production to our exact specifications.',
    author: 'Abhijatya',
    role: 'Founder',
    brand: 'Luwak Clothing',
    metric: 'First-Attempt Sample Approval',
  },
];

export const BUYER_DECKS: readonly BuyerDeckResource[] = [
  {
    id: 'deck-company',
    title: 'Company Profile & Credentials',
    subtitle: 'Corporate overview, dual-unit capacities, and export track record',
    format: 'Company Brief · Spec Sheet',
    size: '4.2 MB',
    highlights: ['30+ Yrs Heritage (Ludhiana 1995 + Noida 2008)', 'Direct Factory Model Without Buying Agents', '65,000+ Pcs/Month Combined Scale'],
  },
  {
    id: 'deck-capabilities',
    title: 'Capability, MOQ & Finish Matrix',
    subtitle: 'Machinery list, special chemical washes, sublimation specs, and lead times',
    format: 'Capability Sheet · Spec Sheet',
    size: '6.8 MB',
    highlights: ['12 In-House Specialisations', 'AATCC / ISO Fabric Finish Standards', '300–500 Pc Capsule to Bulk Tier Pricing'],
  },
  {
    id: 'deck-lookbook',
    title: 'S/S & A/W Product Catalogue',
    subtitle: 'Athletic jerseys, resort wovens, tailored shirts, and technical activewear',
    format: 'Product Catalogue · Spec Sheet',
    size: '18.4 MB',
    highlights: ['3,000+ Ready Pattern Blocks', 'Custom Neck Tapes, Crests & Trims', 'GSM & Yarn Composition Breakdown'],
  },
  {
    id: 'deck-compliance',
    title: 'SEDEX, GOTS & AQL 2.5 Audit Pack',
    subtitle: 'Social compliance, fair wage verification, women leadership, and QC logs',
    format: 'Audit Summary · Spec Sheet',
    size: '2.3 MB',
    highlights: ['SEDEX SMETA & GOTS Traceability', '6-Checkpoint AQL 2.5 Inspection Protocol', 'Zero Child Labour & ZDHC Dye Compliance'],
  },
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    q: 'What is your minimum order quantity (MOQ) per style?',
    a: 'Our standard MOQ is 500 pieces for woven garments and 300 pieces for knitted jerseys, hoodies, and activewear. Repeat buyers and capsule test launches can split colourways across shared fabric lots.',
  },
  {
    q: 'How long does proto and pre-production sampling take?',
    a: 'Proto samples typically ship within 7 to 14 days from receipt of a complete tech pack, depending on fabric and embroidery complexity, with 99% first-sample measurement accuracy.',
  },
  {
    q: 'Do you deal directly without buying agents or intermediaries?',
    a: 'Yes. We work factory-direct from our Noida and Ludhiana units—removing agent commissions, preventing tech pack leaks, and giving you a single dedicated merchandiser from sample to shipment.',
  },
  {
    q: 'Can you manufacture custom sublimated jerseys with woven crests and trims?',
    a: 'Yes. Our athletic knitting division handles roll-to-roll sublimation, woven and satin crests, silicone badges, custom jacquard collar ribs, moisture-wicking micro-pique, UV 50+, and antimicrobial treatments.',
  },
  {
    q: 'What ethical and sustainability certifications do your facilities maintain?',
    a: 'Our floors maintain SEDEX SMETA compliance, GOTS certification for organic cotton programmes, OEKO-TEX Standard 100 dyed yarns, ZDHC wash chemistry standards, and a strict zero-tolerance policy on child labour.',
  },
  {
    q: 'What shipping incoterms and payment terms do you offer?',
    a: 'We ship FOB Nhava Sheva or Mundra, FCA New Delhi Air, CIF, or door-to-door DDP to the USA, Canada, UK, Europe, UAE, and South Africa. Standard terms are 30% advance against PI and 70% against BL, with LC at sight available.',
  },
];

export const INDUSTRY_INSIGHTS: readonly InsightArticle[] = [
  {
    id: 'ins-jersey-techpack',
    tag: 'Technical Knitwear',
    readTime: '6 min read',
    date: 'Q4 2026',
    title: 'Engineering Sublimated Football & Retro Jerseys Without Ink Bleeding or Seam Puckering',
    excerpt: 'How yarn filament count, heat-calendar dwell time (205°C / 38s), and 4-needle flatlock tension determine whether a retro kit holds up across 50 match washes.',
    image: '/images/ng-sportswear.jpg',
    keyTakeaways: [
      'Specify 180–195 GSM DTY micro-pique polyester for crisp dye-sublimation sharpness without transparency.',
      'Pair contrast collar ribs with dyed-to-match herringbone neck tape to prevent neckline stretch after laundering.',
      'Run a pre-bulk wash-fastness and crocking test (ISO 105-X12) before cutting full production rolls.',
    ],
  },
  {
    id: 'ins-direct-vs-agent',
    tag: 'Sourcing Strategy',
    readTime: '5 min read',
    date: 'Q4 2026',
    title: 'Direct Factory Partnership vs. Buying Agents: Protecting Designs & Margin',
    excerpt: 'Why international brands are moving from multi-tier sourcing intermediaries to integrated Indian manufacturers with CAD, wet processing, and AQL 2.5 QC under one roof.',
    image: '/images/ng-factory-floor.jpg',
    keyTakeaways: [
      'Removing agent markups saves 12–18% landed cost while cutting lab-dip and fit approval delays.',
      'Keeping tech packs inside one factory prevents unreleased designs from circulating across outside jobbers.',
      '4-point incoming roll audit stops shade-band defects before a single pattern panel is cut.',
    ],
  },
  {
    id: 'ins-gots-sedex',
    tag: 'Compliance & Quality',
    readTime: '7 min read',
    date: 'Q4 2026',
    title: 'Inside SEDEX & GOTS Audit Readiness: Fair Wages, Women Leadership & Traceable Cotton',
    excerpt: 'How verified organic transaction certificates (TC), ZDHC closed-loop enzyme washing, and women-led sewing floors meet EU and US retail import standards.',
    image: '/images/ng-ethical-women.jpg',
    keyTakeaways: [
      'Collect both Scope Certificates (SC) and Transaction Certificates (TC) per shipment for GOTS organic claims.',
      'Bio-enzyme and ozone finishing reduce wash water usage by up to 45% compared to legacy stone washing.',
      'AQL 2.5 final inspection paired with 30-minute inline checks keeps minor defect rates under 0.4%.',
    ],
  },
];

export const EXPORT_LOGISTICS_CORRIDORS: readonly {
  readonly region: string;
  readonly ports: string;
  readonly terms: string;
  readonly transit: string;
}[] = [
  { region: 'United States', ports: 'New York · Los Angeles · Savannah', terms: 'FOB / CIF / DDP', transit: '24–30d Sea · 4–6d Air' },
  { region: 'Canada', ports: 'Toronto · Vancouver · Montreal', terms: 'FOB / DDP', transit: '26–32d Sea · 5–7d Air' },
  { region: 'UK & Europe', ports: 'London · Rotterdam · Hamburg · Genoa', terms: 'FOB / CIF / DDP', transit: '19–25d Sea · 3–5d Air' },
  { region: 'Middle East (UAE)', ports: 'Jebel Ali · Dubai Air Cargo', terms: 'CIF / DDP', transit: '7–10d Sea · 2–3d Air' },
  { region: 'South Africa', ports: 'Durban · Cape Town', terms: 'FOB / CIF', transit: '16–22d Sea · 4–6d Air' },
];
