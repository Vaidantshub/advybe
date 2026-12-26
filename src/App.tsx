import { useState } from 'react';
import AgencyHeroSection from './components/AgencyHeroSection';
import { ContactSection } from './components/ContactSection';
import { CtaSection } from './components/CtaSection';
import { Footer } from './components/Footer';
import { MediaShowcaseSection } from './components/MediaShowcaseSection';
import { PricingSection } from './components/PricingSection';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { StandardsSection } from './components/StandardsSection';
import { StatementSection } from './components/StatementSection';
import { WhySection } from './components/WhySection';
import { WorkSection } from './components/WorkSection';
import { KaleidoTunnel } from './components/ui/kaleido-tunnel';
import { LayeredText } from './components/ui/layered-text';

const ADVYBE_LAYERED_LINES = [
  { top: '\u00A0', bottom: 'ATTENTION' },
  { top: 'ATTENTION', bottom: 'STRATEGY' },
  { top: 'STRATEGY', bottom: 'CREATIVE' },
  { top: 'CREATIVE', bottom: 'CAMPAIGNS' },
  { top: 'CAMPAIGNS', bottom: 'CONVERSION' },
  { top: 'CONVERSION', bottom: 'GROWTH' },
  { top: 'GROWTH', bottom: '\u00A0' },
];

export function App() {
  const [selectedService, setSelectedService] = useState('');

  return (
    <div className="relative min-h-screen bg-[#09103D] text-[#F5F4F0]">
      {/* Full-viewport vivid blue KaleidoTunnel background */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <KaleidoTunnel
          fullBackground
          tint="#2027f2"
          speed={0.85}
          twist={9}
          blur={1}
          className="h-full w-full"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(8,14,62,0.38)_0%,rgba(6,10,44,0.68)_100%)]"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#F5F4F0] focus:px-4 focus:py-2 focus:text-sm focus:text-[#080D34]"
        >
          Skip to main content
        </a>

        <main id="main-content">
          <AgencyHeroSection />
          <section
            aria-label="AdVybe core focus"
            className="overflow-x-clip"
          >
            <LayeredText lines={ADVYBE_LAYERED_LINES} />
          </section>
          <MediaShowcaseSection />
          <StatementSection />
          <ServicesSection onSelectServiceForContact={setSelectedService} />
          <PricingSection />
          <MediaShowcaseSection />
          <WorkSection />
          <WhySection />
          <ProcessSection />
          <StandardsSection />
          <CtaSection />
          <ContactSection preselectedService={selectedService} />
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;
