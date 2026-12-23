import { AtelierDirectorySection } from '@/components/sections/AtelierDirectorySection';
import { JerseyShowcaseSection } from '@/components/sections/JerseyShowcaseSection';
import { TrustAndGlanceSection } from '@/components/sections/TrustAndGlanceSection';

export default function HomePage() {
  return (
    <>
      <JerseyShowcaseSection />
      <TrustAndGlanceSection />
      <AtelierDirectorySection />
    </>
  );
}
