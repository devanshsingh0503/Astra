import type { Metadata } from 'next';
import { CapabilitiesSection } from '@/components/sections/CapabilitiesSection';
import { PageHeader } from '@/components/ui/PageHeader';
import { PageStepBanner } from '@/components/ui/PageStepBanner';

export const metadata: Metadata = {
  title: 'Capabilities & MOQs — ASTRA APPAREL',
  description:
    'Private-label apparel manufacturing capabilities, product MOQs, and six direct-factory pillars.',
};

export default function CapabilitiesPage() {
  return (
    <>
      <PageHeader
        index="02 / 05"
        section="Capabilities"
        title="Core specialisations"
        accentWord="under one roof"
        description="Explore our garment categories, OEM/ODM production models, embellishment crafts, and flexible capsule MOQs."
      />
      <CapabilitiesSection />
      <PageStepBanner
        prev={{ label: '3D Garment Studio', href: '/', tag: '01 / 05' }}
        next={{ label: 'Fabric Finishes', href: '/finishes', tag: '03 / 05' }}
      />
    </>
  );
}
