import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Star } from 'lucide-react';
import { CurvedUnderline } from '@/components/ui/curved-underline';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export interface AvatarList {
  image: string;
}

interface HeroSectionProps {
  avatarList: AvatarList[];
}

export default function HeroSection({ avatarList }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [failedAvatars, setFailedAvatars] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-hero01-reveal]', {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[84vh] items-center justify-center overflow-hidden pt-32 pb-16 sm:pt-36 sm:pb-20"
    >
      {/* Subtle blue atmospheric depth via fast CSS radial gradients (no GPU blur pass) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-[520px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(28,56,168,0.34)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/4 h-[480px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(58,91,255,0.26)_0%,transparent_70%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1060px] flex-col items-center px-5 text-center sm:px-8 [text-shadow:0_2px_28px_rgba(4,8,45,0.5)]">
        <h1
          data-hero01-reveal
          data-silk-anchor
          className="font-display text-[clamp(2.25rem,7.4vw,6rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-white"
        >
          Making bold brands
          <br />
          impossible to{' '}
          <span className="relative inline-block font-editorial-italic text-[1.14em] font-normal tracking-[-0.01em] text-[#E6EEFF]">
            ignore
            <CurvedUnderline delay={0.5} />
          </span>
        </h1>

        <p
          data-hero01-reveal
          data-silk-anchor
          className="mt-7 max-w-[54ch] text-base sm:text-lg leading-[1.6] text-[#DCE4FF]"
        >
          At AdVybe, we combine strategic marketing, high-performing creative, and digital
          experiences to help ambitious brands capture attention and grow in competitive markets.
        </p>

        {/* Centered Get Started Pill + Avatar Stack + 5 Stars */}
        <div
          data-hero01-reveal
          className="mt-10 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-7"
        >
          <a
            href="#contact"
            data-silk-anchor
            className="group inline-flex items-center gap-4 rounded-full bg-[#F5F4F0] pl-6 pr-1.5 py-1.5 font-display text-sm font-semibold text-[#080D34] shadow-[0_12px_32px_rgba(4,8,45,0.4)] transition-colors duration-200 hover:bg-[#FF6338]"
          >
            <span>Get Started</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#080D34] text-[#F5F4F0] transition-transform duration-200 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </a>

          <div className="flex items-center gap-3.5 text-left">
            <div className="flex -space-x-2.5">
              {avatarList.map((avatar, idx) =>
                failedAvatars[idx] ? (
                  <div
                    key={avatar.image}
                    className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#0B1245] bg-[#162063] font-display text-xs font-medium text-[#F5F4F0]"
                    aria-hidden="true"
                  >
                    A{idx + 1}
                  </div>
                ) : (
                  <img
                    key={avatar.image}
                    src={avatar.image}
                    alt={`AdVybe creative team member ${idx + 1}`}
                    loading="eager"
                    decoding="async"
                    onError={() =>
                      setFailedAvatars((prev) => ({ ...prev, [idx]: true }))
                    }
                    className="h-10 w-10 rounded-full border-2 border-[#0B1245] object-cover"
                  />
                )
              )}
            </div>

            <div>
              <div className="flex items-center gap-1 text-[#FF8A38]" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <p className="mt-1 text-xs font-medium text-[#DCE4FF]">
                Available for select growth partners
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
