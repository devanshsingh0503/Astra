import type { Metadata } from 'next';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { PageHeader } from '@/components/ui/PageHeader';
import { PageStepBanner } from '@/components/ui/PageStepBanner';

export const metadata: Metadata = {
  title: 'Process & QC — ASTRA APPAREL',
  description:
    'Structured 7–14 day sampling workflow and six-checkpoint AQL 2.5 quality assurance inspection.',
};

export default function ProcessPage() {
  return (
    <>
      <PageHeader
        index="04 / 05"
        section="Process & QC"
        title="Six quality checkpoints before"
        accentWord="one carton seals"
        description="From tech pack NDA and 7–14 day proto sampling through inline checks and final AQL 2.5 inspection."
      />
      <ProcessSection />
      <PageStepBanner
        prev={{ label: 'Fabric Finishes', href: '/finishes', tag: '03 / 05' }}
        next={{ label: 'Factory Tour', href: '/factory', tag: '05 / 05' }}
      />
    </>
  );
}
