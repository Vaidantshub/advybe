import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, X } from 'lucide-react';
import { CONCEPT_PROJECTS, type ConceptProject } from '../data/advybeData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { ConceptMockup } from './ConceptMockups';

gsap.registerPlugin(ScrollTrigger);

export const WorkSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ConceptProject | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-work-card]', {
        y: 32,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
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

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="work-heading"
      className="hairline-t py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between pb-12 sm:pb-16">
          <div>
            <p className="font-display text-xs font-medium uppercase tracking-[0.14em] text-[#9A9B9F]">
              Selected Concept Studies
            </p>
            <h2
              id="work-heading"
              className="mt-3 font-display text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#F5F4F0]"
            >
              Creativity That Moves Brands{' '}
              <span className="font-editorial-italic font-normal">Forward.</span>
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm leading-[1.6] text-[#9A9B9F]">
            The showcases below are clearly labeled studio concept studies demonstrating our design
            and campaign capabilities—not fabricated client partnerships.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-14 lg:grid-cols-12">
          {CONCEPT_PROJECTS.map((project) => (
            <article
              key={project.id}
              data-work-card
              className={`group flex flex-col ${project.spanClass}`}
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className={`relative w-full overflow-hidden border border-white/12 text-left cursor-pointer ${project.aspectClass}`}
                aria-label={`View concept project: ${project.title}`}
              >
                <ConceptMockup project={project} />
                <span className="absolute left-4 top-4 rounded-full bg-[#080E38]/92 md:bg-[#080E38]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#BFD2FF] border border-white/20 md:backdrop-blur-xs">
                  {project.conceptLabel}
                </span>
              </button>

              <div className="mt-5 flex flex-col gap-3 border-b border-white/10 pb-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 text-xs uppercase tracking-[0.12em] text-[#9A9B9F]">
                      <span className="font-display font-semibold text-[#FF6338]">
                        {project.number}
                      </span>
                      <span>{project.industry}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-2xl sm:text-[1.75rem] font-medium tracking-[-0.025em] text-[#F5F4F0]">
                      {project.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 font-display text-xs font-medium text-[#F5F4F0] transition-colors hover:border-[#F5F4F0] hover:bg-[#F5F4F0] hover:text-[#090A0B] cursor-pointer"
                  >
                    <span>View Concept</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <p className="max-w-[60ch] text-sm sm:text-base leading-[1.6] text-[#9A9B9F]">
                  {project.description}
                </p>

                <div className="mt-1 flex flex-wrap gap-2">
                  {project.services.map((srv) => (
                    <span
                      key={srv}
                      className="text-xs font-medium text-[#F5F4F0]/80 border border-white/12 px-2.5 py-0.5"
                    >
                      {srv}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Concept Study Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 md:bg-black/80 p-4 sm:p-6 md:backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="concept-modal-title"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-[780px] overflow-y-auto border border-white/15 bg-[#080E38] p-6 sm:p-10 text-[#F5F4F0] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-5">
                <div>
                  <span className="inline-block bg-[#F5F4F0] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#090A0B]">
                    {selectedProject.conceptLabel}
                  </span>
                  <h3
                    id="concept-modal-title"
                    className="mt-3 font-display text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-[#F5F4F0]"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#9A9B9F]">{selectedProject.industry}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#F5F4F0] hover:bg-[#F5F4F0] hover:text-[#090A0B] cursor-pointer"
                  aria-label="Close concept detail"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="my-6 aspect-[16/9] w-full overflow-hidden border border-white/12">
                <ConceptMockup project={selectedProject} />
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#9A9B9F]">
                    Creative Direction
                  </h4>
                  <p className="mt-2 text-sm leading-[1.65] text-[#F5F4F0]/90">
                    {selectedProject.directionNotes}
                  </p>
                </div>
                <div>
                  <h4 className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#9A9B9F]">
                    Concept Deliverables
                  </h4>
                  <ul className="mt-2 space-y-2 text-sm text-[#F5F4F0]/90">
                    {selectedProject.deliverableBreakdown.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6338]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-4 border-t border-white/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-[#BFD2FF]/80">
                  Studio concept showcase created by AdVybe to demonstrate creative direction and structure.
                </p>
                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F5F4F0] px-5 py-2.5 font-display text-xs font-semibold text-[#090A0B] hover:bg-[#FF6338]"
                >
                  <span>Build Something Like This</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
