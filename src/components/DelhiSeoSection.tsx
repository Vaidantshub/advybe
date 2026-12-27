import React, { useState } from 'react';
import { ChevronDown, MapPin } from 'lucide-react';
import { CurvedUnderline } from '@/components/ui/curved-underline';

const DELHI_NCR_AREAS = [
  'New Delhi',
  'West Delhi',
  'South Delhi',
  'Uttam Nagar',
  'Janakpuri',
  'Dwarka',
  'Rohini',
  'Noida',
  'Greater Noida',
  'Gurgaon',
  'Faridabad',
  'Ghaziabad',
];

const INDIA_HUBS = [
  'Mumbai',
  'Pune',
  'Bangalore',
  'Hyderabad',
  'Chennai',
  'Kolkata',
  'Ahmedabad',
  'Jaipur',
  'Chandigarh',
  'Lucknow',
  'Indore',
];

const INDUSTRIES = [
  'Restaurants & Cafes',
  'Real Estate',
  'Doctors & Clinics',
  'Dentists',
  'Gyms & Fitness',
  'Salons & Beauty',
  'Schools & Coaching',
  'Hotels & Hospitality',
  'E-commerce & D2C',
  'Fashion Brands',
  'Jewellers',
  'Interior Designers',
  'Lawyers',
  'Manufacturers',
  'Travel Agencies',
  'Startups & SMEs',
];

const FAQS = [
  {
    q: 'What makes AdVybe a strong digital marketing agency in Delhi NCR?',
    a: 'AdVybe combines commercial growth strategy with creative execution under one roof—pairing performance marketing (Meta Ads, Google Ads & PPC), social media management, Reels editing, UGC ads, local SEO, and fast conversion-focused websites instead of generic agency templates.',
  },
  {
    q: 'Which areas in Delhi NCR and India does AdVybe serve?',
    a: 'AdVybe serves brands across New Delhi, West Delhi, South Delhi, Uttam Nagar, Janakpuri, Dwarka, Rohini, Noida, Greater Noida, Gurgaon, Faridabad, and Ghaziabad, as well as remote clients across Mumbai, Pune, Bangalore, Hyderabad, Jaipur, Chandigarh, and pan-India.',
  },
  {
    q: "What industries do AdVybe's digital marketing services cover?",
    a: 'We build campaigns for startups, small businesses, D2C ecommerce, fashion brands, jewellers, restaurants, hotels, real estate, doctors, clinics, dentists, gyms, salons, schools, coaching institutes, interior designers, lawyers, manufacturers, and travel agencies.',
  },
  {
    q: 'Do you offer SEO, local SEO, Meta Ads, Google Ads, and Reels editing packages?',
    a: 'Yes. AdVybe offers flexible monthly and quarterly packages covering social media marketing, Instagram & Facebook ads, Google Ads & PPC lead generation, short-form video & Reels editing, SEO & Google ranking strategy, and website or landing page development.',
  },
  {
    q: 'How can I hire AdVybe or check digital marketing package pricing?',
    a: 'Explore our transparent plans in the Pricing section or message AdVybe directly on WhatsApp at +91 98992 98398 with your business goals, city, and required services for a tailored proposal.',
  },
];

export const DelhiSeoSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="delhi-seo"
      aria-labelledby="delhi-seo-heading"
      className="hairline-t bg-[#070B2A]/82 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 font-display text-xs font-medium uppercase tracking-[0.14em] text-[#BFD2FF]/80">
              <MapPin className="h-3.5 w-3.5 text-[#FF6338]" aria-hidden="true" />
              Delhi NCR &amp; Pan-India
            </p>
            <h2
              id="delhi-seo-heading"
              data-silk-anchor
              className="mt-3 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white"
            >
              Digital marketing built for{' '}
              <span className="relative inline-block font-editorial-italic font-normal text-[#E6EEFF]">
                Delhi NCR.
                <CurvedUnderline inView delay={0.2} />
              </span>
            </h2>
            <p className="mt-4 max-w-[46ch] text-sm sm:text-base leading-[1.65] text-[#DCE4FF]/80">
              From local SEO and Google ranking strategy to Meta Ads, Instagram marketing,
              short-form video Reels editing, and high-converting websites—AdVybe helps ambitious
              businesses turn local and national search attention into qualified inquiries.
            </p>

            <div className="mt-8">
              <h3 className="font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-[#BFD2FF]/75">
                Delhi NCR Service Areas
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {DELHI_NCR_AREAS.map((area) => (
                  <li
                    key={area}
                    className="rounded-full border border-white/14 bg-[#0D154E]/80 px-3 py-1 text-xs text-[#E6EEFF]"
                  >
                    {area}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-[1.6] text-[#B8C7F0]/75">
                Also partnering remotely with brands across {INDIA_HUBS.join(', ')} and pan-India.
              </p>
            </div>

            <div className="mt-8 border-t border-white/12 pt-6">
              <h3 className="font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-[#BFD2FF]/75">
                Industries We Grow
              </h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {INDUSTRIES.map((ind) => (
                  <li
                    key={ind}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-[#DCE4FF]/85"
                  >
                    {ind}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="font-display text-xs font-medium uppercase tracking-[0.14em] text-[#BFD2FF]/80">
              FAQ
            </p>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-white">
              Common questions
            </h3>

            <div className="mt-6 divide-y divide-white/12 border-y border-white/12">
              {FAQS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.q} className="py-4 sm:py-5">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left font-display text-base sm:text-lg font-semibold text-white transition-colors hover:text-[#BFD2FF] cursor-pointer"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#FF6338] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen ? (
                      <p className="mt-3 max-w-[66ch] text-sm sm:text-base leading-[1.65] text-[#DCE4FF]/80">
                        {item.a}
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
