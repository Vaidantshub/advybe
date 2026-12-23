import React from 'react';
import { STUDIO_STANDARDS } from '../data/advybeData';

export const StandardsSection: React.FC = () => {
  return (
    <section
      aria-labelledby="standards-heading"
      className="hairline-t py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="font-display text-xs font-medium uppercase tracking-[0.14em] text-[#9A9B9F]">
              Client Partnership Standard
            </p>
            <h2
              id="standards-heading"
              className="mt-3 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#F5F4F0]"
            >
              Built On Clear Communication. Driven By{' '}
              <span className="font-editorial-italic font-normal">Creative Execution.</span>
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between">
            <p className="text-base sm:text-lg leading-[1.65] text-[#9A9B9F]">
              We never publish fabricated testimonials or borrowed metrics. Trust is earned through
              how we scope work, communicate week to week, and execute creative that respects your
              brand and your budget.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-white/12 pt-8 sm:grid-cols-3">
              {STUDIO_STANDARDS.map((item) => (
                <div key={item.label}>
                  <h3 className="font-display text-sm font-semibold text-[#F5F4F0]">
                    {item.label}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.55] text-[#9A9B9F]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
