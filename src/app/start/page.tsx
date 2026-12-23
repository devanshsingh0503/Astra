import type { Metadata } from 'next';
import { Suspense } from 'react';
import { StartSection } from '@/components/sections/StartSection';
import { PageHeader } from '@/components/ui/PageHeader';
import { PageStepBanner } from '@/components/ui/PageStepBanner';

export const metadata: Metadata = {
  title: 'Start Your Collection — ASTRA APPAREL',
  description:
    'Upload your tech pack under mutual NDA for direct-factory costing and 7–14 day physical sampling.',
};

function StartSectionFallback() {
  return (
    <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 lg:px-12">
      <div className="skeleton-shimmer h-[500px] w-full rounded-3xl border hairline-light" />
    </div>
  );
}

export default function StartPage() {
  return (
    <>
      <PageHeader
        index="BRIEF"
        section="Start Collection"
        title="Launch your next run"
        accentWord="direct from factory"
        description="Share your tech pack or spec brief below for 24-hour costing and 7–14 day sampling under mutual NDA."
        ctaLabel="Back to Studio"
        ctaHref="/"
      />
      <Suspense fallback={<StartSectionFallback />}>
        <StartSection />
      </Suspense>
      <PageStepBanner
        prev={{ label: 'Factory Tour', href: '/factory', tag: '05 / 05' }}
        next={{ label: '3D Studio', href: '/', tag: '01 / 05' }}
        showQuoteCta={false}
      />
    </>
  );
}
