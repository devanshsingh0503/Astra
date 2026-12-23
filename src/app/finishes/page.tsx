import type { Metadata } from 'next';
import { FinishesSection } from '@/components/sections/FinishesSection';
import { PageHeader } from '@/components/ui/PageHeader';
import { PageStepBanner } from '@/components/ui/PageStepBanner';

export const metadata: Metadata = {
  title: 'Fabric Finishes — ASTRA APPAREL',
  description:
    'ISO & AATCC tested fabric treatments including PFC-free DWR, Dry-Fit wicking, antimicrobial, UV 50+, and enzyme washes.',
};

export default function FinishesPage() {
  return (
    <>
      <PageHeader
        index="03 / 05"
        section="Finishes"
        title="Fabric treatments tested to"
        accentWord="ISO & AATCC"
        description="Technical performance finishes and bio-enzyme garment washes calibrated for wash retention and clean hand-feel."
      />
      <FinishesSection />
      <PageStepBanner
        prev={{ label: 'Capabilities', href: '/capabilities', tag: '02 / 05' }}
        next={{ label: 'Process & QC', href: '/process', tag: '04 / 05' }}
      />
    </>
  );
}
