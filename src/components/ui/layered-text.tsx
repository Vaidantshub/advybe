import { useEffect, useRef, useState } from 'react';
import type React from 'react';
import { gsap } from 'gsap';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export interface LayeredTextLine {
  top: string;
  bottom: string;
}

interface LayeredTextProps {
  lines?: LayeredTextLine[];
  fontSize?: string;
  fontSizeMd?: string;
  lineHeight?: number;
  lineHeightMd?: number;
  className?: string;
}

const DEFAULT_LINES: LayeredTextLine[] = [
  { top: '\u00A0', bottom: 'INFINITE' },
  { top: 'INFINITE', bottom: 'PROGRESS' },
  { top: 'PROGRESS', bottom: 'INNOVATION' },
  { top: 'INNOVATION', bottom: 'FUTURE' },
  { top: 'FUTURE', bottom: 'DREAMS' },
  { top: 'DREAMS', bottom: 'ACHIEVEMENT' },
  { top: 'ACHIEVEMENT', bottom: '\u00A0' },
];

export function LayeredText({
  lines = DEFAULT_LINES,
  fontSize = '72px',
  fontSizeMd = '32px',
  lineHeight = 60,
  lineHeightMd = 32,
  className = '',
}: LayeredTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [toggled, setToggled] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const activeFontSize = isMobile ? fontSizeMd : fontSize;
  const activeLineHeight = isMobile ? lineHeightMd : lineHeight;
  const baseOffset = isMobile ? 16 : 35;
  const centerIndex = Math.floor(lines.length / 2);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const paragraphs = container.querySelectorAll('p');
    gsap.set(paragraphs, { y: 0 });

    if (reducedMotion) return;

    const tl = gsap.timeline({ paused: true });
    tl.to(paragraphs, {
      y: -activeLineHeight,
      duration: 0.75,
      ease: 'power2.out',
      stagger: 0.06,
    });
    timelineRef.current = tl;

    const handleMouseEnter = () => tl.play();
    const handleMouseLeave = () => {
      setToggled(false);
      tl.reverse();
    };

    container.addEventListener('mouseenter', handleMouseEnter);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      container.removeEventListener('mouseenter', handleMouseEnter);
      container.removeEventListener('mouseleave', handleMouseLeave);
      tl.kill();
      timelineRef.current = null;
    };
  }, [lines, activeLineHeight, reducedMotion]);

  const handleClick = () => {
    if (reducedMotion || !timelineRef.current) return;
    if (toggled) {
      timelineRef.current.reverse();
      setToggled(false);
    } else {
      timelineRef.current.play();
      setToggled(true);
    }
  };

  return (
    <div
      ref={containerRef}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-pressed={toggled}
      aria-label="Interactive layered typography — hover or click to shift layers"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
      className={`mx-auto py-14 sm:py-20 font-display font-bold tracking-[-0.03em] uppercase text-[#FFFFFF] antialiased cursor-pointer select-none overflow-x-clip ${className}`}
      style={{ fontSize: activeFontSize }}
    >
      <ul className="list-none p-0 m-0 flex flex-col items-center">
        {lines.map((line, index) => {
          const translateX = (index - centerIndex) * baseOffset;
          const isEven = index % 2 === 0;
          return (
            <li
              key={`${line.top}-${line.bottom}-${index}`}
              className="overflow-hidden relative"
              style={
                {
                  height: `${activeLineHeight}px`,
                  transform: `translateX(${translateX}px) skew(${
                    isEven ? '60deg, -30deg' : '0deg, -30deg'
                  }) scaleY(${isEven ? '0.66667' : '1.33333'})`,
                } as React.CSSProperties
              }
            >
              <p
                className="px-3 sm:px-[15px] align-top whitespace-nowrap m-0 text-[#FFFFFF]"
                style={{
                  height: `${activeLineHeight}px`,
                  lineHeight: `${activeLineHeight - (isMobile ? 2 : 5)}px`,
                }}
              >
                {line.top}
              </p>
              <p
                className="px-3 sm:px-[15px] align-top whitespace-nowrap m-0 text-[#BFD2FF]"
                style={{
                  height: `${activeLineHeight}px`,
                  lineHeight: `${activeLineHeight - (isMobile ? 2 : 5)}px`,
                }}
              >
                {line.bottom}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default LayeredText;
