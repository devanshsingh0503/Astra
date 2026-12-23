import type { Metadata } from 'next';
import { FactorySection } from '@/components/sections/FactorySection';
import { PageHeader } from '@/components/ui/PageHeader';
import { PageStepBanner } from '@/components/ui/PageStepBanner';

export const metadata: Metadata = {
  title: 'Factory Tour — ASTRA APPAREL',
  description:
    'Inside our private-label apparel production floors, client reviews, and worldwide export delivery.',
};

export default function FactoryPage() {
  return (
    <>
      <PageHeader
        index="05 / 05"
        section="Factory Tour"
        title="Inside our"
        accentWord="production floors"
        description="Walk through our studio, cutting, stitching, and quality departments alongside verified brand reviews."
      />
      <FactorySection />
      <PageStepBanner
        prev={{ label: 'Process & QC', href: '/process', tag: '04 / 05' }}
        next={{ label: 'Start Collection', href: '/start', tag: 'Brief' }}
        showQuoteCta={false}
      />
    </>
  );
}
