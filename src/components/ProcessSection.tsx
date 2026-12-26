import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/advybeData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export const ProcessSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  const current = PROCESS_STEPS[activeStep];

  return (
    <section
      aria-labelledby="process-heading"
      className="hairline-t py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between pb-12 sm:pb-16">
          <div>
            <p className="font-display text-xs font-medium uppercase tracking-[0.14em] text-[#9A9B9F]">
              Methodology
            </p>
            <h2
              id="process-heading"
              className="mt-3 font-display text-[clamp(2rem,4vw,3.3rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#F5F4F0]"
            >
              A Disciplined{' '}
              <span className="font-editorial-italic font-normal">Four-Step Process.</span>
            </h2>
          </div>
          <p className="max-w-[42ch] text-sm sm:text-base leading-[1.6] text-[#9A9B9F]">
            Every engagement follows a clear sequence from discovery to continuous creative and
            performance optimization.
          </p>
        </div>

        {/* Desktop Horizontal Interactive Timeline (lg+) */}
        <div className="hidden lg:block">
          <div className="relative mb-10">
            <div className="h-[1px] w-full bg-white/12" />
            <div
              className="absolute top-0 left-0 h-[2px] bg-[#FF6338] transition-all duration-400 ease-out"
              style={{ width: `${((activeStep + 1) / PROCESS_STEPS.length) * 100}%` }}
            />
          </div>

          <div className="grid grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step, idx) => {
              const isSelected = idx === activeStep;
              const isPassed = idx <= activeStep;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  onMouseEnter={() => setActiveStep(idx)}
                  aria-current={isSelected ? 'step' : undefined}
                  className={`group text-left border-t-2 pt-6 pb-4 transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'border-[#FF6338]'
                      : isPassed
                      ? 'border-white/40 hover:border-white'
                      : 'border-transparent hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-display text-sm font-semibold tracking-[0.06em] ${
                        isSelected ? 'text-[#FF6338]' : 'text-[#9A9B9F]'
                      }`}
                    >
                      {step.number}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition-colors ${
                        isSelected ? 'bg-[#FF6338]' : 'bg-white/15'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-medium tracking-[-0.025em] text-[#F5F4F0]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.6] text-[#9A9B9F]">{step.summary}</p>
                </button>
              );
            })}
          </div>

          <motion.div
            key={current.number}
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 grid grid-cols-12 items-center gap-8 border border-white/15 bg-[#070C30]/88 md:bg-[#070C30]/80 p-8 md:backdrop-blur-xs"
          >
            <div className="col-span-3 border-r border-white/12 pr-6">
              <span className="text-xs uppercase tracking-[0.12em] text-[#9A9B9F]">
                Stage Output
              </span>
              <p className="mt-1.5 font-display text-lg font-medium text-[#F5F4F0]">
                {current.output}
              </p>
            </div>
            <div className="col-span-9">
              <p className="text-base leading-[1.65] text-[#F5F4F0]/90">{current.detail}</p>
            </div>
          </motion.div>
        </div>

        {/* Mobile & Tablet Vertical Timeline (<lg) */}
        <div className="lg:hidden relative border-l border-white/15 pl-6 space-y-10">
          {PROCESS_STEPS.map((step, idx) => {
            const isSelected = idx === activeStep;
            return (
              <div key={step.number} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#090A0B] ${
                    isSelected ? 'bg-[#FF6338]' : 'bg-[#F5F4F0]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className="w-full text-left cursor-pointer"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-xs font-semibold text-[#FF6338]">
                      {step.number}
                    </span>
                    <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-[#F5F4F0]">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-sm leading-[1.6] text-[#9A9B9F]">{step.summary}</p>
                  <p className="mt-2.5 text-sm leading-[1.6] text-[#F5F4F0]/90">{step.detail}</p>
                  <span className="mt-3 inline-block border border-white/12 bg-[#131416] px-2.5 py-1 text-[11px] font-medium text-[#F5F4F0]">
                    Output: {step.output}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
