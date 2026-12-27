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
const DelhiSeoSection = lazy(() =>
  import('./components/DelhiSeoSection').then((m) => ({ default: m.DelhiSeoSection }))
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
// Opt-in only (OFF by default) so initial load & scrolling stay lag-free with 0 kB Three.js overhead.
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

  return (
    <div className="relative min-h-screen bg-[#09103D] text-[#F5F4F0] overflow-x-clip">
      {enableSpider ? (
        <Suspense fallback={null}>
          <SilkSpiderCursor
            silkColor="#E6EEFF"
            bounceColor="#2027f2"
            shadowColor="#040826"
            seedWebs={2}
            maxDpr={1.5}
            zIndex={40}
          />
        </Suspense>
      ) : null}

      {/* Opt-in 3D spider toggle (desktop only, off by default for zero lag) */}
      <button
        type="button"
        onClick={() => setEnableSpider((prev) => !prev)}
        aria-pressed={enableSpider}
        title={
          enableSpider
            ? 'Turn off 3D spider cursor (Delete/Backspace clears webs)'
            : 'Want the interactive 3D spider experience? Turn it on (may use extra GPU).'
        }
        className="fixed bottom-5 right-5 z-50 hidden md:inline-flex items-center gap-2 rounded-full border border-white/18 bg-[#080E38]/92 px-3.5 py-2 font-display text-xs font-medium text-[#E6EEFF] shadow-[0_10px_30px_rgba(3,6,28,0.5)] transition-colors hover:border-[#BFD2FF]/50 hover:bg-[#111B64] cursor-pointer"
      >
        <span
          aria-hidden="true"
          className={`h-2 w-2 rounded-full transition-colors ${
            enableSpider ? 'bg-[#FF6338]' : 'bg-white/35'
          }`}
        />
        <span>{enableSpider ? '3D Spider: On' : 'Try 3D Spider?'}</span>
      </button>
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
            <DelhiSeoSection />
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
