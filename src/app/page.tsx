'use client';

import { useState } from 'react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { AdvantagesAndSpecialisations } from '@/components/sections/AdvantagesAndSpecialisations';
import { FactoryAndGlobalSection } from '@/components/sections/FactoryAndGlobalSection';
import { FinishesAndProcessSection } from '@/components/sections/FinishesAndProcessSection';
import { JerseyShowcaseSection } from '@/components/sections/JerseyShowcaseSection';
import { LookbookSection } from '@/components/sections/LookbookSection';
import { PortalAndFooterSection } from '@/components/sections/PortalAndFooterSection';
import { TrustAndGlanceSection } from '@/components/sections/TrustAndGlanceSection';

export default function HomePage() {
  const [quoteCategory, setQuoteCategory] = useState('');

  return (
    <div className="min-h-screen bg-bone">
      <SiteHeader />
      <main>
        <JerseyShowcaseSection />
        <TrustAndGlanceSection />
        <AdvantagesAndSpecialisations />
        <LookbookSection onSelectQuoteCategory={setQuoteCategory} />
        <FinishesAndProcessSection />
        <FactoryAndGlobalSection />
        <PortalAndFooterSection preselectedCategory={quoteCategory} />
      </main>
    </div>
  );
}
