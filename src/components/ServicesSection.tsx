import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/advybeData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const SERVICE_IMAGES: Record<string, string> = {
  'digital-marketing': '/work/atelier-monolith.jpg',
  'social-media-growth': '/work/kinetic-archive.jpg',
  'ugc-video-ads': '/services/video-studio.jpg',
  'website-development': '/services/web-dev.jpg',
  'performance-marketing': '/work/valence-acoustics.jpg',
  'creative-branding': '/work/solis-botanicals.jpg',
};

interface ServicesSectionProps {
  onSelectServiceForContact: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForContact,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const activeService = SERVICES[activeIndex];

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-service-row]', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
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
      id="services"
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="hairline-t py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between pb-12 sm:pb-16">
          <div>
            <p className="font-display text-xs font-medium uppercase tracking-[0.14em] text-[#9A9B9F]">
              Capabilities
            </p>
            <h2
              id="services-heading"
              className="mt-3 font-display text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#F5F4F0]"
            >
              Services Built For{' '}
              <span className="font-editorial-italic font-normal">Modern Growth.</span>
            </h2>
          </div>
          <p className="max-w-[40ch] text-sm sm:text-base leading-[1.6] text-[#9A9B9F]">
            Select any discipline to inspect its deliverables, strategic role, and scope.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Service List (Left 7 cols) */}
          <div className="lg:col-span-7 border-t border-white/15 bg-[#070B2A]/82 md:bg-[#070B2A]/65 md:backdrop-blur-xs">
            {SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={service.id}
                  data-service-row
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`group border-b border-white/15 transition-colors duration-300 ${
                    isActive ? 'bg-[#101858]/80' : 'hover:bg-[#0C1245]/55'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-expanded={isActive}
                    className="w-full px-4 py-6 sm:px-6 sm:py-7 text-left cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-baseline gap-4 sm:gap-7">
                        <span
                          className={`font-display text-sm font-medium tracking-[0.04em] transition-colors ${
                            isActive ? 'text-[#FF6338]' : 'text-[#9A9B9F]'
                          }`}
                        >
                          {service.number}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-3">
                            <h3 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.025em] text-[#F5F4F0]">
                              {service.title}
                            </h3>
                            <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#9A9B9F]">
                              — {service.disciplineTag}
                            </span>
                          </div>
                          <p className="mt-2.5 max-w-[52ch] text-sm sm:text-base leading-[1.55] text-[#9A9B9F]">
                            {service.description}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isActive
                            ? 'border-[#F5F4F0] bg-[#F5F4F0] text-[#090A0B] rotate-45'
                            : 'border-white/15 text-[#F5F4F0] group-hover:border-white/40'
                        }`}
                        aria-hidden="true"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isActive ? 'grid-rows-[1fr] opacity-100 mt-5' : 'grid-rows-[0fr] opacity-0 mt-0'
                      }`}
                    >
                      <div className="overflow-hidden pl-9 sm:pl-12">
                        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                          <div className="flex flex-wrap gap-2">
                            {service.deliverables.map((item) => (
                              <span
                                key={item}
                                className="border border-white/12 bg-[#090A0B] px-2.5 py-1 text-xs font-medium text-[#F5F4F0]"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                          <a
                            href="#contact"
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectServiceForContact(service.title);
                            }}
                            className="inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.08em] text-[#F5F4F0] hover:text-[#FF6338]"
                          >
                            <span>Discuss {service.title}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Sticky Architectural Discipline Detail Card (Right 5 cols) */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 border border-white/15 bg-[#080E36]/88 md:bg-[#080E36]/80 p-6 sm:p-8 md:backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-display text-xs font-medium uppercase tracking-[0.12em] text-[#9A9B9F]">
                  {activeService.disciplineTag}
                </span>
                <span className="font-display text-xs font-semibold text-[#FF6338]">
                  {activeService.number} / 06
                </span>
              </div>

              <div className="relative my-7 flex min-h-[250px] flex-col justify-between overflow-hidden rounded-xl border border-white/15 bg-[#080E36] p-6">
                <img
                  key={activeService.id}
                  src={SERVICE_IMAGES[activeService.id] ?? '/services/web-dev.jpg'}
                  alt={activeService.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,10,40,0.32)_0%,rgba(6,10,40,0.65)_48%,rgba(6,10,40,0.94)_100%)]"
                />
                <span className="relative z-10 font-display text-5xl font-semibold tracking-[-0.04em] text-white/45">
                  {activeService.number}
                </span>
                <div className="relative z-10 mt-8">
                  <p className="font-display text-2xl font-semibold tracking-[-0.025em] text-white">
                    {activeService.title}
                  </p>
                  <p className="mt-2 text-sm leading-[1.6] text-[#DCE4FF]/90">
                    {activeService.description}
                  </p>
                </div>
              </div>

              <div>
                <p className="font-display text-xs font-medium uppercase tracking-[0.12em] text-[#9A9B9F]">
                  Core Deliverables
                </p>
                <ul className="mt-3 space-y-2">
                  {activeService.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center justify-between border-b border-white/10 pb-2 text-sm font-medium text-[#F5F4F0]"
                    >
                      <span>{item}</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FF6338]" aria-hidden="true" />
                    </li>
                  ))}
                </ul>

                <a
                  href={`https://wa.me/919899298398?text=${encodeURIComponent(
                    `Hi AdVybe! I would like to inquire about ${activeService.title}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-6 inline-flex w-full items-center justify-between rounded-full bg-[#F5F4F0] pl-6 pr-2 py-2 font-display text-sm font-semibold text-[#080D34] transition-colors hover:bg-[#FF6338]"
                >
                  <span>Inquire About {activeService.title}</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#080D34] text-[#F5F4F0]">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
