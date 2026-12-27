import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import AgencyHeroSection from './components/AgencyHeroSection';
import { KaleidoTunnel } from './components/ui/kaleido-tunnel';
import { LayeredText } from './components/ui/layered-text';

const MediaShowcaseSection = lazy(() =>
  import('./components/MediaShowcaseSection').then((m) => ({ default: m.MediaShowcaseSection }))
);
const StatementSection = lazy(() =>
  import('./components/StatementSection').then((m) => ({ default: m.StatementSection }))
);
const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((m) => ({ default: m.ServicesSection }))
);
const PricingSection = lazy(() =>
  import('./components/PricingSection').then((m) => ({ default: m.PricingSection }))
);
const WorkSection = lazy(() =>
  import('./components/WorkSection').then((m) => ({ default: m.WorkSection }))
);
const WhySection = lazy(() =>
  import('./components/WhySection').then((m) => ({ default: m.WhySection }))
);
const TeamSection = lazy(() =>
  import('./components/TeamSection').then((m) => ({ default: m.TeamSection }))
);
const ProcessSection = lazy(() =>
  import('./components/ProcessSection').then((m) => ({ default: m.ProcessSection }))
);
const StandardsSection = lazy(() =>
  import('./components/StandardsSection').then((m) => ({ default: m.StandardsSection }))
);
const CtaSection = lazy(() =>
  import('./components/CtaSection').then((m) => ({ default: m.CtaSection }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer }))
);
// Lazy-load the Three.js spider cursor only on desktop/fine-pointer devices so mobile pays 0 kB.
const SilkSpiderCursor = lazy(() => import('./components/ui/silk-spider-cursor'));

function DeferredSection({
  children,
  minHeight = 220,
}: {
  children: ReactNode;
  minHeight?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [mount, setMount] = useState(false);

  useEffect(() => {
    if (mount) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setMount(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setMount(true);
          io.disconnect();
        }
      },
      { rootMargin: '450px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [mount]);

  return (
    <div ref={ref} style={mount ? undefined : { minHeight }}>
      {mount ? (
        <Suspense fallback={<div style={{ minHeight }} aria-hidden="true" />}>
          {children}
        </Suspense>
      ) : null}
    </div>
  );
}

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
  const [enableSpider, setEnableSpider] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: fine) and (min-width: 768px)');
    const sync = () => setEnableSpider(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#09103D] text-[#F5F4F0] overflow-x-clip">
      {enableSpider ? (
        <Suspense fallback={null}>
          <SilkSpiderCursor
            silkColor="#E6EEFF"
            bounceColor="#2027f2"
            shadowColor="#040826"
            seedWebs={3}
            zIndex={40}
          />
        </Suspense>
      ) : null}
      {/* Full-viewport vivid blue KaleidoTunnel background (sharp 1-sample mode on mobile, 8-sample on desktop) */}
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
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(8,14,62,0.34)_0%,rgba(6,10,44,0.62)_100%)]"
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
          <section aria-label="AdVybe core focus" className="overflow-x-clip">
            <LayeredText lines={ADVYBE_LAYERED_LINES} />
          </section>

          <DeferredSection minHeight={440}>
            <MediaShowcaseSection />
          </DeferredSection>

          <Suspense fallback={<div className="min-h-[240px]" aria-hidden="true" />}>
            <StatementSection />
            <ServicesSection onSelectServiceForContact={setSelectedService} />
            <PricingSection />
            <WorkSection />
            <WhySection />
            <TeamSection />
            <ProcessSection />
          </Suspense>

          <DeferredSection minHeight={520}>
            <StandardsSection />
          </DeferredSection>

          <Suspense fallback={<div className="min-h-[240px]" aria-hidden="true" />}>
            <CtaSection />
            <ContactSection preselectedService={selectedService} />
          </Suspense>
        </main>

        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </div>
  );
}

export default App;
