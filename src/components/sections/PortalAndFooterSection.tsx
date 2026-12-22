'use client';

import {
  CheckCircle2,
  ChevronDown,
  Download,
  FileCheck2,
  FileText,
  Lock,
  MessageCircle,
  Upload,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  BUYER_DECKS,
  FAQ_ITEMS,
  PRODUCT_CATEGORIES,
  SITE_META,
  type BuyerDeckResource,
} from '@/data/manufacturer';

interface PortalAndFooterProps {
  readonly preselectedCategory: string;
}

function downloadTextDossier(filename: string, body: string) {
  const blob = new Blob([body], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function PortalAndFooterSection({
  preselectedCategory,
}: PortalAndFooterProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeDeck, setActiveDeck] = useState<BuyerDeckResource | null>(null);

  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [country, setCountry] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(
    preselectedCategory || PRODUCT_CATEGORIES[0]!.name,
  );
  const [quantity, setQuantity] = useState('500 – 2,000 pcs');
  const [incoterm, setIncoterm] = useState('FOB Nhava Sheva (Sea)');
  const [notes, setNotes] = useState('');
  const [ndaRequired, setNdaRequired] = useState(true);
  const [techPackFile, setTechPackFile] = useState<{
    name: string;
    sizeKb: number;
  } | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedCategory) {
      setCategory(preselectedCategory);
    }
  }, [preselectedCategory]);

  const estimatedSampleTat =
    category.toLowerCase().includes('jersey') ||
    category.toLowerCase().includes('hoodie')
      ? '7 – 10 Days (Proto Sample)'
      : '10 – 14 Days (Pattern + Proto)';

  const handleFilePick = (files: FileList | null) => {
    const file = files?.[0];
    if (!file) return;
    setTechPackFile({
      name: file.name,
      sizeKb: Math.max(1, Math.round(file.size / 1024)),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refId = `AST-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
  };

  const handleDownloadDeckSpec = (deck: BuyerDeckResource) => {
    const content = [
      `ASTRA APPAREL — ${deck.title.toUpperCase()}`,
      `============================================================`,
      `Summary: ${deck.subtitle}`,
      `Factories: ${SITE_META.noidaAddress} | ${SITE_META.ludhianaAddress}`,
      `Contact: ${SITE_META.email} | ${SITE_META.phone}`,
      ``,
      `KEY SPECIFICATIONS:`,
      ...deck.highlights.map((h, i) => `  ${i + 1}. ${h}`),
      ``,
      `Monthly Capacity: ${SITE_META.monthlyCapacity} pcs`,
      `On-Time Dispatch: ${SITE_META.onTimeRate} | Defect Rate: ${SITE_META.defectRate}`,
    ].join('\n');

    downloadTextDossier(`${deck.id}-astra-apparel.txt`, content);
  };

  return (
    <>
      {/* 1. BUYER RESOURCES & FAQ */}
      <section
        id="resources"
        className="border-b hairline-light bg-sand py-24 text-ink"
      >
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cerulean">
                Buyer Resources
              </p>
              <h2 className="mt-2 font-display text-4xl font-normal sm:text-5xl">
                Specifications ready to{' '}
                <span className="italic text-cerulean">share internally</span>.
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-ash">
              Review corporate credentials, factory capacities, and audit summaries
              or download plain-text spec sheets.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BUYER_DECKS.map((deck) => (
              <div
                key={deck.id}
                className="flex flex-col justify-between border hairline-light bg-paper p-6 transition-colors hover:border-cerulean"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-medium text-cerulean">
                    <span className="inline-flex items-center gap-1.5">
                      <FileText className="h-3.5 w-3.5" />
                      {deck.size}
                    </span>
                    <span className="text-ash">2026</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-medium text-ink">
                    {deck.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ash">
                    {deck.subtitle}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-2 border-t hairline-light pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveDeck(deck)}
                    className="flex-1 border border-cerulean/30 bg-bone py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-cerulean transition-colors hover:bg-cerulean hover:text-white"
                  >
                    Preview Spec
                  </button>
                  <button
                    type="button"
                    aria-label={`Download ${deck.title}`}
                    onClick={() => handleDownloadDeckSpec(deck)}
                    className="flex h-8 w-9 items-center justify-center border border-coral/50 bg-coral/25 text-ink transition-colors hover:bg-coral"
                  >
                    <Download className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div className="mt-20 grid grid-cols-1 gap-10 border-t hairline-light pt-16 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cerulean">
                Frequently Asked
              </p>
              <h3 className="mt-2 font-display text-4xl font-normal leading-tight text-ink">
                What sourcing managers{' '}
                <span className="italic text-cerulean">ask first</span>.
              </h3>
              <p className="mt-4 text-xs leading-relaxed text-ash sm:text-sm">
                Need immediate clarification on yarn weights, lab-dips, or export
                schedules? Reach our merchandising team directly on WhatsApp.
              </p>
              <a
                href={`https://wa.me/${SITE_META.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2.5 border border-[#1E8E49]/40 bg-paper px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#176E38] transition-colors hover:bg-[#176E38] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp · {SITE_META.phone}
              </a>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {FAQ_ITEMS.map((item, idx) => {
                const open = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="border hairline-light bg-paper transition-colors"
                  >
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-sm font-medium text-ink">{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-cerulean transition-transform duration-300 ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <div className="border-t hairline-light px-5 py-4 text-xs leading-relaxed text-ash sm:text-sm">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. TECH PACK UPLOAD & QUOTE FORM */}
      <section id="start" className="border-b hairline-light bg-bone py-24 text-ink">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between border border-cerulean/25 bg-sand p-8 text-ink lg:col-span-5 lg:p-10">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cerulean">
                  Start Your Collection
                </span>
                <h2 className="mt-3 font-display text-4xl font-normal leading-tight sm:text-5xl">
                  Upload your <span className="italic text-cerulean">Tech Pack</span>{' '}
                  now.
                </h2>
                <p className="mt-4 text-xs leading-relaxed text-ash sm:text-sm">
                  One PDF or CAD measurement sheet replaces dozens of emails. Our
                  senior merchandising head reviews every inquiry within 24 business
                  hours.
                </p>

                <label
                  htmlFor="techpack-upload"
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragActive(true);
                  }}
                  onDragLeave={() => setDragActive(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragActive(false);
                    handleFilePick(e.dataTransfer.files);
                  }}
                  className={`mt-8 flex cursor-pointer flex-col items-center justify-center border border-dashed p-8 text-center transition-colors ${
                    dragActive
                      ? 'border-cerulean bg-paper'
                      : 'border-cerulean/40 bg-paper/90 hover:border-cerulean'
                  }`}
                >
                  <input
                    id="techpack-upload"
                    type="file"
                    accept=".pdf,.ai,.dxf,.png,.jpg,.jpeg,.webp"
                    className="sr-only"
                    onChange={(e) => handleFilePick(e.target.files)}
                  />
                  {techPackFile ? (
                    <>
                      <FileCheck2 className="h-8 w-8 text-cerulean" />
                      <div className="mt-3 text-sm font-medium text-ink">
                        {techPackFile.name}
                      </div>
                      <div className="mt-1 text-xs font-medium text-cerulean">
                        {techPackFile.sizeKb} KB · Attached to inquiry
                      </div>
                    </>
                  ) : (
                    <>
                      <Upload className="h-7 w-7 text-cerulean" />
                      <div className="mt-3 text-sm font-medium text-ink">
                        Drop your tech pack or click to browse
                      </div>
                      <div className="mt-1 text-[11px] uppercase tracking-[0.12em] text-ash">
                        PDF · AI · DXF · PNG · JPG (Up to 50 MB)
                      </div>
                    </>
                  )}
                </label>

                <div className="mt-6 border hairline-light bg-paper p-5">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-cerulean">
                    Sampling Summary
                  </div>
                  <div className="mt-3 space-y-2 text-xs">
                    <div className="flex justify-between gap-3">
                      <span className="text-ash">Selected Category</span>
                      <span className="text-right font-semibold text-ink">
                        {category}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-ash">Sample Lead Time</span>
                      <span className="font-semibold text-cerulean">
                        {estimatedSampleTat}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-ash">Pricing Model</span>
                      <span className="font-medium text-ink">
                        Direct Factory (0% Agent Markup)
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-2 border-t hairline-light pt-5 text-xs text-ash">
                <Lock className="h-3.5 w-3.5 shrink-0 text-cerulean" />
                <span>
                  Covered under mutual NDA · Merchandising Desk:{' '}
                  <strong className="text-ink">{SITE_META.email}</strong>
                </span>
              </div>
            </div>

            <div className="border hairline-light bg-paper p-8 lg:col-span-7 lg:p-10">
              {submittedRef ? (
                <div className="flex h-full flex-col items-start justify-center py-8">
                  <CheckCircle2 className="h-11 w-11 text-cerulean" />
                  <span className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-cerulean">
                    Inquiry Recorded · Ref #{submittedRef}
                  </span>
                  <h3 className="mt-2 font-display text-4xl font-normal text-ink">
                    Thank you. Your brief is with our{' '}
                    <span className="italic text-cerulean">merchandising head</span>.
                  </h3>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-ash">
                    Thank you, <strong>{fullName || 'Partner'}</strong>. Your inquiry
                    for <strong>{category}</strong> ({quantity}, {incoterm}) has been
                    prepared for review.
                  </p>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        const summary = [
                          `ASTRA APPAREL — PRODUCTION INQUIRY #${submittedRef}`,
                          `Client: ${fullName} (${company || 'Private Label'})`,
                          `Country: ${country || 'N/A'} | Email: ${email}`,
                          `Programme: ${category}`,
                          `Volume: ${quantity} | Incoterm: ${incoterm}`,
                          `Tech Pack File: ${techPackFile ? techPackFile.name : 'Pending'}`,
                          `NDA Requested: ${ndaRequired ? 'Yes' : 'No'}`,
                          `Notes: ${notes || 'None'}`,
                        ].join('\n');
                        downloadTextDossier(`astra-brief-${submittedRef}.txt`, summary);
                      }}
                      className="inline-flex items-center gap-2 bg-cerulean px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white hover:bg-cerulean-deep"
                    >
                      <Download className="h-4 w-4" />
                      Download Inquiry Receipt
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="border border-ink/25 bg-bone px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink hover:border-cerulean"
                    >
                      Submit Another Style
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cerulean">
                      01 · Contact Details
                    </span>
                    <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-ash">
                          Full Name *
                        </span>
                        <input
                          required
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Elena Vance"
                          className="mt-1.5 w-full border hairline-light bg-bone px-3.5 py-2.5 text-sm text-ink outline-none focus:border-cerulean"
                        />
                      </label>
                      <label className="block">
                        <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-ash">
                          Brand / Company
                        </span>
                        <input
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Your clothing label or retail group"
                          className="mt-1.5 w-full border hairline-light bg-bone px-3.5 py-2.5 text-sm text-ink outline-none focus:border-cerulean"
                        />
                      </label>
                      <label className="block">
                        <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-ash">
                          Work Email *
                        </span>
                        <input
                          required
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="sourcing@yourbrand.com"
                          className="mt-1.5 w-full border hairline-light bg-bone px-3.5 py-2.5 text-sm text-ink outline-none focus:border-cerulean"
                        />
                      </label>
                      <label className="block">
                        <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-ash">
                          Destination Country
                        </span>
                        <input
                          type="text"
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          placeholder="USA / UK / Germany / UAE"
                          className="mt-1.5 w-full border hairline-light bg-bone px-3.5 py-2.5 text-sm text-ink outline-none focus:border-cerulean"
                        />
                      </label>
                    </div>
                  </div>

                  <div className="border-t hairline-light pt-5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cerulean">
                      02 · Production Specifications
                    </span>
                    <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <label className="block sm:col-span-1">
                        <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-ash">
                          Product Category
                        </span>
                        <select
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="mt-1.5 w-full border hairline-light bg-bone px-3 py-2.5 text-sm text-ink outline-none focus:border-cerulean"
                        >
                          {PRODUCT_CATEGORIES.map((c) => (
                            <option key={c.slug} value={c.name}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="block">
                        <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-ash">
                          Estimated Volume
                        </span>
                        <select
                          value={quantity}
                          onChange={(e) => setQuantity(e.target.value)}
                          className="mt-1.5 w-full border hairline-light bg-bone px-3 py-2.5 text-sm text-ink outline-none focus:border-cerulean"
                        >
                          <option>300 – 499 pcs (Capsule)</option>
                          <option>500 – 2,000 pcs</option>
                          <option>2,000 – 10,000 pcs</option>
                          <option>10,000+ pcs (Bulk)</option>
                        </select>
                      </label>
                      <label className="block">
                        <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-ash">
                          Shipping Term
                        </span>
                        <select
                          value={incoterm}
                          onChange={(e) => setIncoterm(e.target.value)}
                          className="mt-1.5 w-full border hairline-light bg-bone px-3 py-2.5 text-sm text-ink outline-none focus:border-cerulean"
                        >
                          <option>FOB Nhava Sheva (Sea)</option>
                          <option>FCA New Delhi (Air Express)</option>
                          <option>CIF Destination Port</option>
                          <option>DDP Door-to-Warehouse</option>
                        </select>
                      </label>
                    </div>

                    <label className="mt-4 block">
                      <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-ash">
                        Fabric GSM, Washes, Trims &amp; Target Delivery
                      </span>
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Specify fabric composition, GSM, GOTS organic / micro-pique, sublimation crests, enzyme wash, or custom woven labels..."
                        className="mt-1.5 w-full border hairline-light bg-bone px-3.5 py-2.5 text-sm text-ink outline-none focus:border-cerulean"
                      />
                    </label>
                  </div>

                  <div className="flex flex-col justify-between gap-4 border-t hairline-light pt-5 sm:flex-row sm:items-center">
                    <label className="flex cursor-pointer items-center gap-2.5 text-xs text-ash">
                      <input
                        type="checkbox"
                        checked={ndaRequired}
                        onChange={(e) => setNdaRequired(e.target.checked)}
                        className="h-4 w-4 accent-[#226192]"
                      />
                      <span>Execute mutual IP &amp; pattern NDA on first reply</span>
                    </label>

                    <button
                      type="submit"
                      className="bg-cerulean px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-coral hover:text-ink"
                    >
                      Submit Collection Brief
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. WARM STONE FOOTER */}
      <footer className="bg-sand pb-10 pt-20 text-ink">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="grid grid-cols-1 gap-10 border-b hairline-light pb-14 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center border border-cerulean bg-paper">
                  <span className="font-display text-2xl italic text-cerulean">A</span>
                </div>
                <div>
                  <div className="font-display text-2xl font-medium tracking-[0.16em] text-ink">
                    ASTRA APPAREL
                  </div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cerulean">
                    {SITE_META.established} · NOIDA &amp; LUDHIANA, INDIA
                  </div>
                </div>
              </div>
              <p className="mt-5 max-w-md text-xs leading-relaxed text-ash">
                Integrated clothing manufacturer and export house uniting private-label
                woven fashion, athletic jerseys, GOTS organic fleece, and direct
                door-to-door logistics.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {['SEDEX SMETA', 'GOTS Organic', 'OEKO-TEX 100', 'AQL 2.5'].map(
                  (cert) => (
                    <span
                      key={cert}
                      className="border border-cerulean/25 bg-paper px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-cerulean"
                    >
                      {cert}
                    </span>
                  ),
                )}
              </div>
            </div>

            <div className="md:col-span-2">
              <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cerulean">
                Navigation
              </div>
              <ul className="mt-4 space-y-2.5 text-xs text-ash">
                <li>
                  <a href="#jersey-stage" className="hover:text-cerulean">
                    3D Sample
                  </a>
                </li>
                <li>
                  <a href="#specialisations" className="hover:text-cerulean">
                    12 Specialisations
                  </a>
                </li>
                <li>
                  <a href="#lookbook" className="hover:text-cerulean">
                    Product Lookbook
                  </a>
                </li>
                <li>
                  <a href="#finishes" className="hover:text-cerulean">
                    Fabric Finishes
                  </a>
                </li>
                <li>
                  <a href="#factory" className="hover:text-cerulean">
                    Factory Tour
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-5">
              <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cerulean">
                Manufacturing Facilities &amp; Contact
              </div>
              <div className="mt-4 grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
                <div className="border hairline-light bg-paper p-4">
                  <div className="font-semibold text-ink">
                    Woven Atelier · Noida NCR
                  </div>
                  <p className="mt-1 text-ash">{SITE_META.noidaAddress}</p>
                </div>
                <div className="border hairline-light bg-paper p-4">
                  <div className="font-semibold text-ink">
                    Knit &amp; Sportswear Mill · Ludhiana
                  </div>
                  <p className="mt-1 text-ash">{SITE_META.ludhianaAddress}</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-6 text-xs font-semibold text-cerulean">
                <span>{SITE_META.phone}</span>
                <span>{SITE_META.email}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 pt-6 text-[10px] uppercase tracking-[0.16em] text-ash sm:flex-row">
            <span>© 2026 ASTRA APPAREL · ALL RIGHTS RESERVED</span>
            <span>9AM – 7PM IST · MONDAY – SATURDAY · DIRECT EXPORT</span>
          </div>
        </div>
      </footer>

      {activeDeck && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="deck-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-sm"
          onClick={() => setActiveDeck(null)}
        >
          <div
            className="relative w-full max-w-xl border border-cerulean/40 bg-bone p-8 text-ink shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close spec preview"
              onClick={() => setActiveDeck(null)}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-ink/20 bg-paper hover:bg-cerulean hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cerulean">
              {activeDeck.format} · {activeDeck.size}
            </span>
            <h3
              id="deck-modal-title"
              className="mt-2 font-display text-3xl font-medium text-ink"
            >
              {activeDeck.title}
            </h3>
            <p className="mt-2 text-xs text-ash">{activeDeck.subtitle}</p>
            <ul className="mt-6 space-y-2.5 border-y hairline-light py-5">
              {activeDeck.highlights.map((hl) => (
                <li key={hl} className="flex items-center gap-2.5 text-xs text-ink">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-cerulean" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => handleDownloadDeckSpec(activeDeck)}
              className="mt-6 flex w-full items-center justify-center gap-2 bg-cerulean py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white hover:bg-cerulean-deep"
            >
              <Download className="h-4 w-4" />
              Download Spec Sheet
            </button>
          </div>
        </div>
      )}
    </>
  );
}
