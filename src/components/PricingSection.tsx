import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ReceiptPrinter, type ReceiptItem } from '@/components/ui/receipt-printer';

interface PricingPlan {
  id: string;
  ref: string;
  name: string;
  tagline: string;
  billingLabel: string;
  items: ReceiptItem[];
}

const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    ref: 'EST-01',
    name: 'Starter Growth',
    tagline: 'For early brands establishing strong creative and social consistency.',
    billingLabel: 'Monthly',
    items: [
      { name: 'Social Media Direction', price: 900 },
      { name: 'Short-Form Ad Edits', quantity: 4, price: 225 },
      { name: 'Strategy Check-In', price: 400 },
    ],
  },
  {
    id: 'scale',
    ref: 'EST-02',
    name: 'Scale Studio',
    tagline: 'Full creative testing, paid acquisition, and conversion web support.',
    billingLabel: 'Monthly',
    items: [
      { name: 'Performance Marketing', price: 1800 },
      { name: 'UGC & Video Ad Pack', quantity: 6, price: 300 },
      { name: 'Landing Page Cro/UI', price: 1200 },
    ],
  },
  {
    id: 'partner',
    ref: 'EST-03',
    name: 'Full Partner',
    tagline: 'End-to-end brand systems, flagship web build, and multi-channel growth.',
    billingLabel: 'Custom',
    items: [
      { name: 'Brand & Art Direction', price: 2400 },
      { name: 'Web & Interactive Build', price: 3200 },
      { name: 'Paid + Creative Retainer', price: 2200 },
    ],
  },
];

export const PricingSection = () => {
  const [selectedId, setSelectedId] = useState<string>(PRICING_PLANS[1].id);
  const [quarterly, setQuarterly] = useState(false);

  const plan = PRICING_PLANS.find((p) => p.id === selectedId) ?? PRICING_PLANS[1];
  const displayItems: ReceiptItem[] = quarterly
    ? plan.items.map((item) => ({
        ...item,
        price: Math.round(item.price * 0.9),
      }))
    : plan.items;

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="hairline-t py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Package Selection (Estimate only — no cart) */}
          <div className="lg:col-span-7">
            <p className="font-display text-xs font-medium uppercase tracking-[0.14em] text-[#BFD2FF]">
              Transparent Billing Estimate
            </p>
            <h2
              id="pricing-heading"
              className="mt-3 font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-white"
            >
              Preview Your{' '}
              <span className="font-editorial-italic font-normal text-[#BFD2FF]">
                Monthly Scope.
              </span>
            </h2>
            <p className="mt-4 max-w-[52ch] text-sm sm:text-base leading-[1.6] text-[#DCE4FF]/80">
              Select a package to print an itemized billing preview. No cart or checkout—these are
              indicative starting estimates tailored during discovery.
            </p>

            {/* Billing cycle toggle */}
            <div className="mt-7 inline-flex rounded-full border border-white/15 bg-[#070C30]/88 md:bg-[#070C30]/80 p-1 md:backdrop-blur-xs">
              <button
                type="button"
                onClick={() => setQuarterly(false)}
                className={`rounded-full px-4 py-1.5 font-display text-xs font-medium transition-colors cursor-pointer ${
                  !quarterly ? 'bg-[#F5F4F0] text-[#080D34]' : 'text-[#BFD2FF] hover:text-white'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setQuarterly(true)}
                className={`rounded-full px-4 py-1.5 font-display text-xs font-medium transition-colors cursor-pointer ${
                  quarterly ? 'bg-[#F5F4F0] text-[#080D34]' : 'text-[#BFD2FF] hover:text-white'
                }`}
              >
                Quarterly (−10%)
              </button>
            </div>

            {/* Package Selector List */}
            <div className="mt-8 border-t border-white/15">
              {PRICING_PLANS.map((p) => {
                const isActive = p.id === selectedId;
                const rawTotal = p.items.reduce(
                  (sum, item) => sum + (quarterly ? Math.round(item.price * 0.9) : item.price) * (item.quantity ?? 1),
                  0
                );
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedId(p.id)}
                    aria-pressed={isActive}
                    className={`w-full border-b border-white/15 px-4 py-6 text-left transition-colors duration-200 cursor-pointer sm:px-6 ${
                      isActive ? 'bg-[#0E1859]/80' : 'hover:bg-[#080F3F]/55'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-display text-xs font-semibold tracking-[0.06em] ${
                            isActive ? 'text-[#FF6338]' : 'text-[#BFD2FF]/70'
                          }`}
                        >
                          {p.ref}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] text-white">
                          {p.name}
                        </h3>
                      </div>
                      <span className="font-display text-xl font-semibold tabular-nums text-[#BFD2FF]">
                        ${rawTotal.toLocaleString('en-US')}
                        <span className="text-xs font-normal text-[#DCE4FF]/65">/mo</span>
                      </span>
                    </div>
                    <p className="mt-2 pl-0 sm:pl-14 max-w-[52ch] text-sm leading-[1.6] text-[#DCE4FF]/75">
                      {p.tagline}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={`https://wa.me/919899298398?text=${encodeURIComponent(
                  `Hi AdVybe! I'd like a custom proposal for ${plan.name} (${quarterly ? 'Quarterly -10%' : 'Monthly'}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-[#F5F4F0] pl-6 pr-1.5 py-1.5 font-display text-sm font-semibold text-[#080D34] transition-colors hover:bg-[#FF6338]"
              >
                <span>Request Custom Proposal</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#080D34] text-[#F5F4F0] transition-transform duration-200 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
              <span className="text-xs text-[#BFD2FF]/75">
                Estimate view only · No payment collected on this page
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Receipt Printer Billing Preview */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end pt-2">
            <ReceiptPrinter
              key={`${plan.id}-${quarterly ? 'q' : 'm'}`}
              store="AdVybe Studio"
              address={`${plan.name} · Estimate Only`}
              date={quarterly ? 'Quarterly Billing (-10%)' : 'Monthly Billing Preview'}
              orderNumber={plan.ref}
              table={plan.billingLabel}
              items={displayItems}
              showTax={false}
              tips={[]}
              message="Indicative estimate — no cart or checkout"
              autoPrint
            />
          </div>
        </div>
      </div>
    </section>
  );
};
