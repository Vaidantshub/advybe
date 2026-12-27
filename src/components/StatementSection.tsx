import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CurvedUnderline } from '@/components/ui/curved-underline';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const StatementSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-statement-reveal]', {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="brand-statement-heading"
      className="py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-3" data-statement-reveal>
            <p className="font-display text-xs font-medium uppercase tracking-[0.14em] text-[#9A9B9F]">
              Positioning
            </p>
            <p className="mt-2 font-display text-sm font-medium text-[#F5F4F0]">
              We turn attention into business growth.
            </p>
          </div>

          <div className="lg:col-span-9">
            <h2
              id="brand-statement-heading"
              data-statement-reveal
              data-silk-anchor
              className="font-display text-[clamp(2rem,4.5vw,3.9rem)] font-bold leading-[1.06] tracking-[-0.04em] text-white"
            >
              Good Marketing Gets Attention.{' '}
              <span className="text-[#BFD2FF]/80">
                Great Marketing Creates{' '}
                <span className="relative inline-block font-editorial-italic text-[1.1em] font-normal text-[#E6EEFF]">
                  Growth.
                  <CurvedUnderline inView delay={0.2} />
                </span>
              </span>
            </h2>

            <div
              data-statement-reveal
              className="mt-10 grid grid-cols-1 gap-8 border-t border-white/10 pt-8 sm:grid-cols-2"
            >
              <p className="text-base leading-[1.65] text-[#9A9B9F]">
                Most agencies separate aesthetics from commercial strategy. Creative teams chase
                awards while performance teams burn through generic templates. That gap costs
                ambitious brands both credibility and momentum.
              </p>
              <p className="text-base leading-[1.65] text-[#F5F4F0]/90">
                AdVybe operates as one integrated growth studio—pairing disciplined brand strategy
                and conversion-focused web engineering with high-performing video, social, and
                acquisition creative.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
