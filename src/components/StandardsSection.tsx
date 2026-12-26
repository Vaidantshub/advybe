import React from 'react';
import { STUDIO_STANDARDS } from '../data/advybeData';
import {
  TestimonialGlobe,
  type GlobeTestimonial,
} from '@/components/ui/testimonial-globe';

function monogramAvatar(initials: string, bg: string, fg = '#FFFFFF'): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" fill="${bg}"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="${fg}" font-family="Inter,system-ui,sans-serif" font-size="34" font-weight="600" letter-spacing="-1">${initials}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

// Clearly labeled sample entries so the interactive globe works without fabricating real client reviews.
const SAMPLE_REVIEW_ENTRIES: GlobeTestimonial[] = [
  {
    id: 'mumbai-sample',
    quote:
      'Sample preview: AdVybe paired brand positioning with a sharp landing experience and clear weekly reporting.',
    name: 'Partner Slot 01',
    role: 'Sample Review Placeholder',
    company: 'D2C Consumer Brand',
    city: 'Mumbai',
    country: 'IN',
    lat: 19.076,
    lng: 72.8777,
    image: monogramAvatar('01', '#141E6B'),
    rating: 5,
    tone: 2,
  },
  {
    id: 'london-sample',
    quote:
      'Sample preview: Short-form ad hooks and visual direction stayed tightly aligned with our commercial goals.',
    name: 'Partner Slot 02',
    role: 'Sample Review Placeholder',
    company: 'Modern Retail Studio',
    city: 'London',
    country: 'UK',
    lat: 51.5072,
    lng: -0.1276,
    image: monogramAvatar('02', '#1B2880'),
    rating: 5,
    tone: 1,
  },
  {
    id: 'new-york-sample',
    quote:
      'Sample preview: Fast creative iteration across social, paid acquisition, and web copy under one studio roof.',
    name: 'Partner Slot 03',
    role: 'Sample Review Placeholder',
    company: 'Growth Software Team',
    city: 'New York',
    country: 'US',
    lat: 40.7128,
    lng: -74.006,
    image: monogramAvatar('03', '#0E1754'),
    rating: 5,
    tone: 3,
  },
  {
    id: 'dubai-sample',
    quote:
      'Sample preview: Clean art direction and structured campaign handoffs without generic agency templates.',
    name: 'Partner Slot 04',
    role: 'Sample Review Placeholder',
    company: 'Hospitality Concept',
    city: 'Dubai',
    country: 'AE',
    lat: 25.2048,
    lng: 55.2708,
    image: monogramAvatar('04', '#2231A0'),
    rating: 5,
    tone: 4,
  },
  {
    id: 'singapore-sample',
    quote:
      'Sample preview: Strategy first, crisp creative execution second—every deliverable had a clear reason.',
    name: 'Partner Slot 05',
    role: 'Sample Review Placeholder',
    company: 'Wellness & Lifestyle',
    city: 'Singapore',
    country: 'SG',
    lat: 1.3521,
    lng: 103.8198,
    image: monogramAvatar('05', '#15206E'),
    rating: 5,
    tone: 5,
  },
  {
    id: 'toronto-sample',
    quote:
      'Sample preview: Direct senior communication from kickoff through launch and post-campaign optimization.',
    name: 'Partner Slot 06',
    role: 'Sample Review Placeholder',
    company: 'Design Hardware Brand',
    city: 'Toronto',
    country: 'CA',
    lat: 43.6532,
    lng: -79.3832,
    image: monogramAvatar('06', '#101A5C'),
    rating: 5,
    tone: 2,
  },
];

export const StandardsSection: React.FC = () => {
  return (
    <section
      id="reviews"
      aria-labelledby="standards-heading"
      className="hairline-t py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 pb-16">
          <div className="lg:col-span-5">
            <p className="font-display text-xs font-medium uppercase tracking-[0.14em] text-[#BFD2FF]">
              Client Partnership Standard
            </p>
            <h2
              id="standards-heading"
              className="mt-3 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-medium leading-[1.08] tracking-[-0.03em] text-white"
            >
              Built On Clear Communication. Driven By{' '}
              <span className="font-editorial-italic font-normal text-[#BFD2FF]">
                Creative Execution.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between">
            <p className="text-base sm:text-lg leading-[1.65] text-[#DCE4FF]/80">
              We replace fabricated testimonials with transparent process. Below is our interactive
              review globe preloaded with clearly marked sample slots—ready for verified client
              reviews as engagements launch.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-white/15 pt-8 sm:grid-cols-3">
              {STUDIO_STANDARDS.map((item) => (
                <div key={item.label}>
                  <h3 className="font-display text-sm font-semibold text-white">
                    {item.label}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.55] text-[#BFD2FF]/75">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Global Reviews Showcase (themed over AdVybe blue tunnel) */}
      <div className="border-t border-white/12 bg-[#070B2A]/68 md:bg-[#070B2A]/35 md:backdrop-blur-xs">
        <TestimonialGlobe
          items={SAMPLE_REVIEW_ENTRIES}
          eyebrow="Customer Reviews · Interactive Preview"
          heading="Drag to explore feedback slots worldwide"
          caption="Placeholder entries only — swap in verified client testimonials as they come in."
          autoRotate
          autoplay
          interval={4200}
          size={440}
        />
      </div>
    </section>
  );
};
