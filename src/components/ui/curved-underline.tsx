import { useId } from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface CurvedUnderlineProps {
  /** Trigger draw on mount (hero) or when scrolled into view (sections). */
  inView?: boolean;
  delay?: number;
  className?: string;
}

export function CurvedUnderline({
  inView = false,
  delay = 0.35,
  className = '',
}: CurvedUnderlineProps) {
  const gradId = useId();
  const reducedMotion = usePrefersReducedMotion();

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 260 18"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute -bottom-[0.14em] left-[-4%] w-[108%] h-[0.22em] overflow-visible ${className}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#BFD2FF" />
          <stop offset="50%" stopColor="#6E92FF" />
          <stop offset="100%" stopColor="#5B6BFF" />
        </linearGradient>
      </defs>
      <motion.path
        d="M2 14 C 68 3, 192 2, 258 13"
        stroke={`url(#${gradId})`}
        strokeWidth="4.5"
        strokeLinecap="round"
        initial={reducedMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0.4 }}
        animate={inView ? undefined : { pathLength: 1, opacity: 1 }}
        whileInView={inView ? { pathLength: 1, opacity: 1 } : undefined}
        viewport={inView ? { once: true, amount: 0.6 } : undefined}
        transition={
          reducedMotion
            ? { duration: 0 }
            : { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }
        }
      />
    </svg>
  );
}
