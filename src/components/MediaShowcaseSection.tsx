import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import {
  TiltedGridHero,
  type TiltedGridItem,
} from '@/components/ui/tilted-grid-hero';
import { CurvedUnderline } from '@/components/ui/curved-underline';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

// Alternating real Drive videos & photos downloaded into public/showcase/
const SHOWCASE_MEDIA: TiltedGridItem[] = [
  {
    src: '/showcase/video-1.mp4',
    type: 'video',
    alt: 'Brand strategy & production launch teaser',
  },
  {
    src: '/showcase/photo-1.jpg',
    type: 'image',
    alt: 'AdVybe brand storytelling visual 1',
  },
  {
    src: '/showcase/video-2.mp4',
    type: 'video',
    alt: 'High-retention ad hook creative reel',
  },
  {
    src: '/showcase/photo-2.jpg',
    type: 'image',
    alt: 'AdVybe brand storytelling visual 2',
  },
  {
    src: '/showcase/video-3.mp4',
    type: 'video',
    alt: 'Premium fitness brand content production',
  },
  {
    src: '/showcase/photo-3.jpg',
    type: 'image',
    alt: 'AdVybe brand storytelling visual 3',
  },
  {
    src: '/showcase/video-4.mp4',
    type: 'video',
    alt: 'Web design & development showcase reel',
  },
  {
    src: '/showcase/photo-4.jpg',
    type: 'image',
    alt: 'AdVybe brand storytelling visual 4',
  },
  {
    src: '/showcase/video-5.mp4',
    type: 'video',
    alt: 'Brand identity & proof creative reel',
  },
];

export const MediaShowcaseSection = () => {
  const [selected, setSelected] = useState<TiltedGridItem | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selected]);

  return (
    <section
      aria-labelledby="reel-showcase-heading"
      className="relative overflow-x-clip py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 text-center mb-6">
        <p className="font-display text-xs font-medium uppercase tracking-[0.16em] text-[#BFD2FF]">
          Selected Reels &amp; Visuals
        </p>
        <h2
          id="reel-showcase-heading"
          className="mt-3 font-display text-[clamp(2rem,4.6vw,3.6rem)] font-extrabold leading-[1.04] tracking-[-0.04em] text-white"
        >
          Every frame,{' '}
          <span className="relative inline-block font-editorial-italic text-[1.12em] font-normal tracking-[-0.01em] text-[#E6EEFF]">
            built to hit.
            <CurvedUnderline inView delay={0.15} />
          </span>
        </h2>
        <p className="mx-auto mt-4 max-w-[46ch] text-sm text-[#DCE4FF]/80">
          Click any photo or reel to open full view with sound.
        </p>
      </div>

      <TiltedGridHero
        images={SHOWCASE_MEDIA}
        speed={4.5}
        tileHeight={62}
        aspectRatio={4 / 5}
        gap={10}
        axis={52}
        curve={70}
        fade={10}
        onItemClick={(item) => setSelected(item)}
        className="h-[420px] sm:h-[520px] lg:h-[580px] w-full bg-transparent"
      />

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={selected.alt ?? 'Showcase media'}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#04071A]/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-[520px] overflow-hidden rounded-2xl border border-white/20 bg-[#080E38] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close media preview"
                className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#080E38]/85 text-white border border-white/20 hover:bg-white hover:text-[#080E38] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {selected.type === 'video' ? (
                <video
                  src={selected.src}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[84vh] w-full object-contain bg-black"
                />
              ) : (
                <img
                  src={selected.src}
                  alt={selected.alt ?? 'AdVybe visual'}
                  className="max-h-[84vh] w-full object-contain bg-[#080E38]"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
