import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const CtaSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-cta-reveal]', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="cta-heading"
      className="hairline-t relative overflow-hidden bg-[#060A28]/82 md:bg-[#060A28]/70 py-24 sm:py-32 lg:py-40 text-[#F5F4F0] md:backdrop-blur-xs"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-[380px] w-[480px] rounded-full bg-[#3B2618]/35 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-[840px]">
          <p
            data-cta-reveal
            className="font-display text-xs font-medium uppercase tracking-[0.14em] text-[#FF6338]"
          >
            Start With AdVybe
          </p>
          <h2
            id="cta-heading"
            data-cta-reveal
            className="mt-4 font-display text-[clamp(2.4rem,5.5vw,4.75rem)] font-medium leading-[1.03] tracking-[-0.035em] text-[#F5F4F0]"
          >
            Your Next Growth Chapter{' '}
            <span className="font-editorial-italic font-normal">Starts Here.</span>
          </h2>
          <p
            data-cta-reveal
            className="mt-6 max-w-[48ch] text-base sm:text-lg leading-[1.6] text-[#9A9B9F]"
          >
            Have a brand, product or idea worth growing? Let&apos;s build something meaningful.
          </p>
          <div data-cta-reveal className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="https://wa.me/919899298398?text=Hi%20AdVybe!%20I%20want%20to%20start%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-4 rounded-full bg-[#F5F4F0] pl-6 pr-1.5 py-1.5 font-display text-sm font-semibold text-[#080D34] transition-colors duration-200 hover:bg-[#FF6338]"
            >
              <span>Start a Conversation</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#080D34] text-[#F5F4F0] transition-transform duration-200 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 font-display text-sm font-medium text-[#F5F4F0] transition-colors hover:border-white hover:bg-white/10"
            >
              <span>Fill Inquiry Form</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
