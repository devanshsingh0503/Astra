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
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { MagneticAction } from '@/components/ui/MagneticAction';
import {
  FAQ_ITEMS,
  PRODUCT_CATEGORIES,
  SITE_META,
} from '@/data/manufacturer';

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

export function StartSection() {
  const searchParams = useSearchParams();
  const queryCategory = searchParams.get('category') ?? '';

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [country, setCountry] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(
    queryCategory || PRODUCT_CATEGORIES[0]!.name,
  );
  const [quantity, setQuantity] = useState('500 – 2,000 pcs');
  const [incoterm, setIncoterm] = useState('FOB (Sea)');
  const [notes, setNotes] = useState('');
  const [ndaRequired, setNdaRequired] = useState(true);
  const [techPackFile, setTechPackFile] = useState<{
    name: string;
    sizeKb: number;
  } | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (queryCategory) {
      const matched = PRODUCT_CATEGORIES.find(
        (c) => c.name.toLowerCase() === queryCategory.toLowerCase(),
      );
      if (matched) setCategory(matched.name);
    }
  }, [queryCategory]);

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
    <section
      id="start"
      className="atelier-weave bg-bone py-10 text-ink sm:py-14"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="atelier-card-dark flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#173F62] via-[#1C4D77] to-[#226192] p-6 text-bone sm:p-8 lg:col-span-5">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F6B292]">
                Tech Pack Upload
              </span>
              <h2 className="mt-2 font-display text-3xl font-normal leading-tight text-paper sm:text-4xl">
                Share your <span className="italic text-[#F6B292]">Tech Pack</span>.
              </h2>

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
                className={`mt-6 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition-colors ${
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
                    <FileCheck2 className="h-7 w-7 text-cerulean" />
                    <div className="mt-2.5 text-sm font-medium text-ink">
                      {techPackFile.name}
                    </div>
                    <div className="mt-1 text-xs font-medium text-cerulean">
                      {techPackFile.sizeKb} KB · Attached
                    </div>
                  </>
                ) : (
                  <>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-coral-wash text-cerulean">
                      <Upload className="h-4 w-4" />
                    </span>
                    <div className="mt-3 text-sm font-medium text-ink">
                      Drop file or browse
                    </div>
                    <div className="mt-1 text-[10.5px] uppercase tracking-[0.12em] text-ash">
                      PDF · AI · DXF · PNG · JPG
                    </div>
                  </>
                )}
              </label>
            </div>

            <div className="mt-6 flex items-center gap-2 border-t border-white/15 pt-4 text-xs text-bone/80">
              <Lock className="h-3.5 w-3.5 shrink-0 text-[#F6B292]" />
              <span>{SITE_META.email}</span>
            </div>
          </div>

          <div className="atelier-card rounded-3xl border border-cerulean/18 bg-paper p-6 sm:p-8 lg:col-span-7">
            {submittedRef ? (
              <div className="flex h-full flex-col items-start justify-center py-6">
                <CheckCircle2 className="h-10 w-10 text-cerulean" />
                <span className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-cerulean">
                  Inquiry Recorded · Ref #{submittedRef}
                </span>
                <h3 className="mt-2 font-display text-3xl font-normal text-ink sm:text-4xl">
                  Your brief is with our{' '}
                  <span className="italic text-cerulean">merchandising team</span>.
                </h3>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-ash">
                  Thank you, <strong>{fullName || 'Partner'}</strong>. Your inquiry
                  for <strong>{category}</strong> ({quantity}, {incoterm}) is ready.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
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
                    className="inline-flex items-center gap-2 rounded-full bg-cerulean px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white hover:bg-cerulean-deep"
                  >
                    <Download className="h-4 w-4" />
                    Download Receipt
                  </MagneticAction>
                  <MagneticAction
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="rounded-full border border-ink/25 bg-bone px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink hover:border-cerulean"
                  >
                    Submit Another
                  </MagneticAction>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                      placeholder="Your clothing label"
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
                      Country
                    </span>
                    <input
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="USA / UK / EU / UAE"
                      className="mt-1.5 w-full rounded-xl border hairline-light bg-bone px-3.5 py-2.5 text-base text-ink outline-none focus:border-cerulean sm:text-sm"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-4 border-t hairline-light pt-4 sm:grid-cols-3">
                  <label className="block">
                    <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-ash">
                      Category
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
                      Volume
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
                      Shipping
                    </span>
                    <select
                      value={incoterm}
                      onChange={(e) => setIncoterm(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border hairline-light bg-bone px-3 py-2.5 text-base text-ink outline-none focus:border-cerulean sm:text-sm"
                    >
                      <option>FOB (Sea)</option>
                      <option>FCA (Air Express)</option>
                      <option>CIF Destination Port</option>
                      <option>DDP Door-to-Warehouse</option>
                    </select>
                  </label>
                </div>

                <label className="block">
                  <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-ash">
                    Notes
                  </span>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Fabric GSM, washes, custom labels, or target timeline..."
                    className="mt-1.5 w-full rounded-xl border hairline-light bg-bone px-3.5 py-2.5 text-base text-ink outline-none focus:border-cerulean sm:text-sm"
                  />
                </label>

                <div className="flex flex-col justify-between gap-4 border-t hairline-light pt-4 sm:flex-row sm:items-center">
                  <label className="flex cursor-pointer items-center gap-2.5 text-xs text-ash">
                    <input
                      type="checkbox"
                      checked={ndaRequired}
                      onChange={(e) => setNdaRequired(e.target.checked)}
                      className="h-4 w-4 rounded accent-[#226192]"
                    />
                    <span>Include mutual NDA</span>
                  </label>

                  <MagneticAction
                    type="submit"
                    className="rounded-full bg-cerulean px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-coral hover:text-ink"
                  >
                    Submit Brief
                  </MagneticAction>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Concise 4-Item FAQ Row */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t hairline-light pt-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-cerulean">
              FAQ
            </span>
            <h2 className="mt-2 font-display text-3xl font-normal leading-tight text-ink">
              Common questions.
            </h2>
            <MagneticAction
              href={`https://wa.me/${SITE_META.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-[#1E8E49]/40 bg-paper px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#176E38] shadow-xs transition-colors hover:bg-[#176E38] hover:text-white"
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
                    className="flex w-full items-center justify-between gap-4 py-4 text-left"
                  >
                    <span className="text-sm font-medium text-ink">{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-cerulean transition-transform duration-300 ${
                        open ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {open && (
                    <div className="pb-4 text-sm leading-relaxed text-ash">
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
  );
}
