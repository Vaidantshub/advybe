import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WHY_ADVYBE } from '../data/advybeData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const WhySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-why-item]', {
        y: 26,
        opacity: 0,
        duration: 0.7,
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
      id="about"
      ref={sectionRef}
      aria-labelledby="why-heading"
      className="hairline-t bg-[#070B2A]/78 md:bg-[#070B2A]/60 py-20 sm:py-28 lg:py-32 md:backdrop-blur-xs"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <p className="font-display text-xs font-medium uppercase tracking-[0.14em] text-[#9A9B9F]">
                Why AdVybe
              </p>
              <h2
                id="why-heading"
                className="mt-3 font-display text-[clamp(2rem,4vw,3.3rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#F5F4F0]"
              >
                Not Just Another{' '}
                <span className="font-editorial-italic font-normal">Marketing Agency.</span>
              </h2>
              <p className="mt-5 max-w-[42ch] text-base leading-[1.6] text-[#9A9B9F]">
                Built for brands that want commercial thinking and creative excellence in the same
                room—without agency bloat or vanity fluff.
              </p>
            </div>

            <div className="hidden lg:block [perspective:900px]" aria-hidden="true">
              <div className="group relative h-52 w-full max-w-[360px] border border-white/12 bg-[#090A0B] p-6 transition-transform duration-500 ease-out hover:[transform:rotateX(4deg)_rotateY(-5deg)]">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-display text-[11px] uppercase tracking-[0.14em] text-[#9A9B9F]">
                    Studio Ethos
                  </span>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF6338]" />
                </div>
                <p className="mt-6 font-display text-xl font-medium leading-[1.25] tracking-[-0.025em] text-[#F5F4F0]">
                  Strategy sets the direction.{' '}
                  <span className="font-editorial-italic font-normal text-[#9A9B9F]">
                    Craft earns the attention.
                  </span>
                </p>
                <div className="mt-6 flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-[#9A9B9F]">
                  <span>Strategy</span>
                  <span className="text-[#FF6338]">+</span>
                  <span>Creative</span>
                  <span className="text-[#FF6338]">+</span>
                  <span>Growth</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
            {WHY_ADVYBE.map((item, idx) => (
              <div
                key={item.number}
                data-why-item
                className={`border-t border-white/15 pt-6 ${
                  idx % 2 === 1 ? 'sm:mt-10' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-semibold text-[#FF6338]">
                    {item.number}
                  </span>
                  <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#9A9B9F]">
                    {item.pillar}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#F5F4F0]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-[1.6] text-[#9A9B9F]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
