'use client';

import {
  CheckCircle2,
  ChevronDown,
  Download,
  FileCheck2,
  Lock,
  MessageCircle,
  Upload,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { MagneticAction } from '@/components/ui/MagneticAction';
import {
  FAQ_ITEMS,
  PRODUCT_CATEGORIES,
  SITE_META,
} from '@/data/manufacturer';

interface PortalAndFooterProps {
  readonly preselectedCategory?: string;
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
  preselectedCategory = '',
}: PortalAndFooterProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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

  return (
    <>
      {/* 1. TECH PACK UPLOAD & QUOTE STUDIO */}
      <section id="start" className="atelier-weave border-b hairline-light bg-bone py-16 text-ink sm:py-24 lg:py-36">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12">
            <div className="atelier-card-dark flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#173F62] via-[#1C4D77] to-[#226192] p-6 text-bone sm:p-8 lg:col-span-5 lg:p-10">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-coral/40 bg-coral/15 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F6B292]">
                  <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                  Start Your Collection
                </span>
                <h2 className="mt-4 font-display text-4xl font-normal leading-tight text-paper sm:text-5xl">
                  Upload your <span className="italic text-[#F6B292]">Tech Pack</span>{' '}
                  now.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-bone/80">
                  Share a PDF or CAD measurement sheet. Our merchandising head reviews
                  every inquiry within 24 business hours.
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
                  className={`mt-8 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition-colors ${
                    dragActive
                      ? 'border-coral bg-white text-ink'
                      : 'border-coral/55 bg-paper text-ink hover:border-coral'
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
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-coral-wash text-cerulean">
                        <Upload className="h-5 w-5" />
                      </span>
                      <div className="mt-3 text-sm font-medium text-ink">
                        Drop your tech pack or click to browse
                      </div>
                      <div className="mt-1 text-[11px] uppercase tracking-[0.12em] text-ash">
                        PDF · AI · DXF · PNG · JPG (Up to 50 MB)
                      </div>
                    </>
                  )}
                </label>

                <div className="mt-6 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xs">
                  <div className="space-y-2.5 text-xs">
                    <div className="flex justify-between gap-3">
                      <span className="text-bone/75">Selected Category</span>
                      <span className="text-right font-semibold text-paper">
                        {category}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-bone/75">Sample Lead Time</span>
                      <span className="font-semibold text-[#F6B292]">
                        {estimatedSampleTat}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-bone/75">Pricing Model</span>
                      <span className="font-medium text-paper">
                        Direct Factory (0% Agent Markup)
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-2 border-t border-white/15 pt-5 text-xs text-bone/80">
                <Lock className="h-3.5 w-3.5 shrink-0 text-[#F6B292]" />
                <span>
                  Covered under mutual NDA ·{' '}
                  <strong className="text-paper">{SITE_META.email}</strong>
                </span>
              </div>
            </div>

            <div className="atelier-card rounded-3xl border border-cerulean/18 bg-paper p-6 sm:p-8 lg:col-span-7 lg:p-10">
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
                    <MagneticAction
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
                      className="inline-flex items-center gap-2 rounded-full bg-cerulean px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white hover:bg-cerulean-deep"
                    >
                      <Download className="h-4 w-4" />
                      Download Inquiry Receipt
                    </MagneticAction>
                    <MagneticAction
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="rounded-full border border-ink/25 bg-bone px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink hover:border-cerulean"
                    >
                      Submit Another Style
                    </MagneticAction>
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
                          className="mt-1.5 w-full rounded-xl border hairline-light bg-bone px-3.5 py-2.5 text-base text-ink outline-none focus:border-cerulean sm:text-sm"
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
                          className="mt-1.5 w-full rounded-xl border hairline-light bg-bone px-3.5 py-2.5 text-base text-ink outline-none focus:border-cerulean sm:text-sm"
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
                          className="mt-1.5 w-full rounded-xl border hairline-light bg-bone px-3.5 py-2.5 text-base text-ink outline-none focus:border-cerulean sm:text-sm"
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
                          className="mt-1.5 w-full rounded-xl border hairline-light bg-bone px-3.5 py-2.5 text-base text-ink outline-none focus:border-cerulean sm:text-sm"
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
                          className="mt-1.5 w-full rounded-xl border hairline-light bg-bone px-3 py-2.5 text-base text-ink outline-none focus:border-cerulean sm:text-sm"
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
                          className="mt-1.5 w-full rounded-xl border hairline-light bg-bone px-3 py-2.5 text-base text-ink outline-none focus:border-cerulean sm:text-sm"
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
                          className="mt-1.5 w-full rounded-xl border hairline-light bg-bone px-3 py-2.5 text-base text-ink outline-none focus:border-cerulean sm:text-sm"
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
                        className="mt-1.5 w-full rounded-xl border hairline-light bg-bone px-3.5 py-2.5 text-base text-ink outline-none focus:border-cerulean sm:text-sm"
                      />
                    </label>
                  </div>

                  <div className="flex flex-col justify-between gap-4 border-t hairline-light pt-5 sm:flex-row sm:items-center">
                    <label className="flex cursor-pointer items-center gap-2.5 text-xs text-ash">
                      <input
                        type="checkbox"
                        checked={ndaRequired}
                        onChange={(e) => setNdaRequired(e.target.checked)}
                        className="h-4 w-4 rounded accent-[#226192]"
                      />
                      <span>Execute mutual IP &amp; pattern NDA on first reply</span>
                    </label>

                    <MagneticAction
                      type="submit"
                      className="rounded-full bg-cerulean px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-coral hover:text-ink"
                    >
                      Submit Collection Brief
                    </MagneticAction>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Concise 4-Item FAQ Row */}
          <div className="mt-24 grid grid-cols-1 gap-10 border-t hairline-light pt-16 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-coral-wash px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                Frequently Asked
              </span>
              <h3 className="mt-3 font-display text-4xl font-normal leading-tight text-ink">
                What sourcing managers{' '}
                <span className="italic text-cerulean">ask first</span>.
              </h3>
              <MagneticAction
                href={`https://wa.me/${SITE_META.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-[#1E8E49]/40 bg-paper px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#176E38] shadow-xs transition-colors hover:bg-[#176E38] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp · {SITE_META.phone}
              </MagneticAction>
            </div>

            <div className="atelier-card divide-y hairline-light rounded-3xl border border-cerulean/15 bg-paper px-6 lg:col-span-7">
              {FAQ_ITEMS.slice(0, 4).map((item, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left"
                    >
                      <span className="text-sm font-medium text-ink">{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-cerulean transition-transform duration-300 ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <div className="pb-5 text-sm leading-relaxed text-ash">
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

      {/* 2. HERITAGE SAPPHIRE FOOTER */}
      <footer
        className="relative overflow-hidden bg-[#143552] pb-10 pt-14 text-bone sm:pb-12 sm:pt-20"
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
          <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-14 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-coral/40 bg-cerulean shadow-sm">
                  <span className="font-display text-2xl italic text-paper">A</span>
                </div>
                <div>
                  <div className="font-display text-2xl font-medium tracking-[0.16em] text-paper">
                    ASTRA APPAREL
                  </div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F6B292]">
                    {SITE_META.established} · NOIDA &amp; LUDHIANA, INDIA
                  </div>
                </div>
              </div>
              <p className="mt-5 max-w-md text-xs leading-relaxed text-bone/80">
                Integrated clothing manufacturer and export house uniting private-label
                woven fashion, athletic jerseys, GOTS organic fleece, and direct
                door-to-door logistics.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {['SEDEX SMETA', 'GOTS Organic', 'OEKO-TEX 100', 'AQL 2.5'].map(
                  (cert) => (
                    <span
                      key={cert}
                      className="rounded-full border border-white/18 bg-white/8 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-paper"
                    >
                      {cert}
                    </span>
                  ),
                )}
              </div>
            </div>

            <div className="md:col-span-2">
              <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F6B292]">
                Navigation
              </div>
              <ul className="mt-4 space-y-2.5 text-xs text-bone/80">
                <li>
                  <a href="#jersey-stage" className="transition-colors hover:text-[#F6B292]">
                    3D Sample
                  </a>
                </li>
                <li>
                  <a href="#specialisations" className="transition-colors hover:text-[#F6B292]">
                    Capabilities
                  </a>
                </li>
                <li>
                  <a href="#finishes" className="transition-colors hover:text-[#F6B292]">
                    Fabric Finishes
                  </a>
                </li>
                <li>
                  <a href="#factory" className="transition-colors hover:text-[#F6B292]">
                    Factory Tour
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-5">
              <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F6B292]">
                Manufacturing Facilities &amp; Contact
              </div>
              <div className="mt-4 grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
                <div className="rounded-2xl border border-white/14 bg-white/7 p-4 backdrop-blur-xs">
                  <div className="font-semibold text-paper">
                    Woven Atelier · Noida NCR
                  </div>
                  <p className="mt-1 text-bone/75">{SITE_META.noidaAddress}</p>
                </div>
                <div className="rounded-2xl border border-white/14 bg-white/7 p-4 backdrop-blur-xs">
                  <div className="font-semibold text-paper">
                    Knit &amp; Sportswear Mill · Ludhiana
                  </div>
                  <p className="mt-1 text-bone/75">{SITE_META.ludhianaAddress}</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-6 text-xs font-semibold text-[#F6B292]">
                <span>{SITE_META.phone}</span>
                <span>{SITE_META.email}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 pt-6 text-[10px] uppercase tracking-[0.16em] text-bone/70 sm:flex-row">
            <span>© 2026 ASTRA APPAREL · ALL RIGHTS RESERVED</span>
            <span>9AM – 7PM IST · MONDAY – SATURDAY · DIRECT EXPORT</span>
          </div>
        </div>
      </footer>
    </>
  );
}
