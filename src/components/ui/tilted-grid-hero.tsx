import * as React from 'react';
import { cn } from '@/lib/utils';

const CAMERA = 1.6;
const MAX_WIDTH = 55;

function arc(bend: number) {
  return (CAMERA - 1 + Math.cos(bend)) / (2 * CAMERA * Math.sin(bend));
}

function measure(
  width: number,
  height: number,
  tile: number,
  aspect: number,
  gap: number,
  bend: number
) {
  const h = Math.min(
    (tile / 100) * height,
    ((MAX_WIDTH / 100) * width) / aspect
  );
  const radius = width * arc(bend);
  if (!(h > 0) || !(radius > 0))
    return { columns: 2, sweep: 0, unit: 0, limit: 0 };
  const deg = (rad: number) => (rad * 180) / Math.PI;
  const unit = deg(h / radius);
  const pitch = (aspect + gap / 100) * unit;
  const limit = deg(bend) + (aspect * unit) / 2;
  const columns = Math.min(60, Math.max(2, Math.ceil((2 * limit) / pitch)));
  const round = (n: number) => +n.toFixed(4);
  const sweep = round((columns * pitch) / 2);
  return {
    columns,
    sweep,
    unit: round(unit),
    limit: round(Math.min(sweep, limit)),
  };
}

export type TiltedGridItem = {
  src: string;
  alt?: string;
  type?: 'image' | 'video';
  poster?: string;
};

export type TiltedGridImage = TiltedGridItem;

export type TiltedGridHeroProps = {
  images: TiltedGridItem[];
  speed?: number;
  tileHeight?: number;
  aspectRatio?: number;
  gap?: number;
  axis?: number;
  curve?: number;
  fade?: number;
  onItemClick?: (item: TiltedGridItem, index: number) => void;
  children?: React.ReactNode;
  className?: string;
};

export function TiltedGridHero({
  images,
  speed = 4,
  tileHeight = 26,
  aspectRatio = 16 / 9,
  gap = 6,
  axis = 56,
  curve = 80,
  fade = 12,
  onItemClick,
  children,
  className,
  ...props
}: React.ComponentProps<'div'> & TiltedGridHeroProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const orbit = `tgh-o-${id}`;
  const tile = `tgh-t-${id}`;
  const bend = (Math.min(85, Math.max(5, curve)) * Math.PI) / 180;

  const [layout, setLayout] = React.useState<ReturnType<typeof measure> | null>(
    null
  );
  const [shown, setShown] = React.useState<Record<number, number>>({});
  const [inView, setInView] = React.useState(true);
  const [isMobile, setIsMobile] = React.useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  // Halve DOM facets on narrow/mobile devices for 2x smoother compositing
  const slices = isMobile ? 8 : 16;

  React.useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const next = measure(width, height, tileHeight, aspectRatio, gap, bend);
      setLayout((prev) =>
        prev?.columns === next.columns &&
        prev.sweep === next.sweep &&
        prev.unit === next.unit
          ? prev
          : next
      );
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [tileHeight, aspectRatio, gap, bend]);

  // Pause video decoders & CSS orbit while scrolled off-screen
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        const visible = entry?.isIntersecting ?? true;
        setInView(visible);
        el.querySelectorAll('video').forEach((vid) => {
          if (visible) vid.play().catch(() => {});
          else vid.pause();
        });
      },
      { rootMargin: '120px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Preload image items only on desktop/non-Save-Data connections
  React.useEffect(() => {
    const saveData = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection?.saveData;
    if (isMobile || saveData) return;
    for (const item of images) {
      if (item.type !== 'video') {
        const img = new Image();
        img.src = item.src;
      }
    }
  }, [images, isMobile]);

  const { columns, sweep, unit, limit } =
    layout ?? measure(1200, 560, tileHeight, aspectRatio, gap, bend);

  const u = (n: number) =>
    `calc(${+n.toFixed(4)} * min(${tileHeight}cqh, ${+(
      MAX_WIDTH / aspectRatio
    ).toFixed(4)}cqw))`;

  const r = 100 * arc(bend);
  const radius = `${+r.toFixed(3)}cqw`;
  const turn = (deg: number) =>
    `translateZ(${radius}) rotateY(${+deg.toFixed(4)}deg) translateZ(-${radius})`;

  const hide = +(((sweep - limit) / (2 * sweep || 1)) * 100).toFixed(4);
  const css =
    `@keyframes ${orbit}{` +
    `from{transform:${turn(-sweep)}}to{transform:${turn(sweep)}}` +
    `0%,${hide}%,${100 - hide}%,100%{visibility:hidden}` +
    `${hide + 0.001}%,${100 - hide - 0.001}%{visibility:visible}}` +
    `@media(prefers-reduced-motion:reduce){.${tile}{animation-play-state:paused}}`;

  const share = aspectRatio / slices;
  const duration = columns * speed;
  const mask = `linear-gradient(90deg,transparent,#000 ${fade}%,#000 ${
    100 - fade
  }%,transparent)`;

  return (
    <div
      ref={ref}
      className={cn('relative overflow-hidden', className)}
      {...props}
      style={{ containerType: 'size', ...props.style }}
    >
      <style>{css}</style>

      <div
        aria-hidden={!onItemClick}
        className={cn(
          'absolute inset-0 transition-opacity duration-500',
          onItemClick ? 'pointer-events-auto' : 'pointer-events-none'
        )}
        style={{
          opacity: layout ? 1 : 0,
          perspective: `${+(r * CAMERA).toFixed(3)}cqw`,
          perspectiveOrigin: `50% ${axis}%`,
          maskImage: mask,
          WebkitMaskImage: mask,
        }}
      >
        {Array.from({ length: columns }, (_, t) => {
          const first = columns - 1 - t;
          const itemIndex = (shown[t] ?? first) % Math.max(images.length, 1);
          const item = images[itemIndex];
          const isVideo = item?.type === 'video';

          return (
            <div
              key={t}
              onClick={
                item && onItemClick
                  ? () => onItemClick(item, itemIndex)
                  : undefined
              }
              role={onItemClick ? 'button' : undefined}
              tabIndex={onItemClick ? 0 : undefined}
              aria-label={onItemClick ? item?.alt ?? 'Open showcase media' : undefined}
              onKeyDown={
                item && onItemClick
                  ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onItemClick(item, itemIndex);
                      }
                    }
                  : undefined
              }
              className={cn(
                tile,
                'absolute',
                onItemClick && 'cursor-pointer focus-visible:outline-2 focus-visible:outline-[#BFD2FF]'
              )}
              style={{
                left: `calc(50% - ${u(aspectRatio / 2)})`,
                top: `calc(${axis}% - ${u(0.5)})`,
                width: u(aspectRatio),
                height: u(1),
                transformStyle: 'preserve-3d',
                animation: `${orbit} ${duration}s linear ${-t * speed}s infinite`,
                animationPlayState: inView ? 'running' : 'paused',
              }}
              onAnimationIteration={(e) => {
                const lap = Math.round(e.elapsedTime / duration);
                setShown((prev) => {
                  const next = lap * columns + first;
                  return prev[t] === next ? prev : { ...prev, [t]: next };
                });
              }}
            >
              {isVideo && item ? (
                <div className="relative size-full overflow-hidden rounded-xl border border-white/20 bg-[#0B1245] shadow-[0_14px_36px_rgba(4,8,40,0.4)]">
                  <video
                    key={item.src}
                    src={item.src}
                    poster={item.poster}
                    autoPlay={inView}
                    loop
                    muted
                    playsInline
                    preload={inView ? 'metadata' : 'none'}
                    className="size-full object-cover"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-2.5 top-2.5 rounded-full bg-[#080E38]/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#BFD2FF]"
                  >
                    Reel
                  </span>
                </div>
              ) : (
                Array.from({ length: slices }, (_, k) => (
                  <div
                    key={k}
                    className={cn(
                      'absolute top-0 overflow-hidden bg-[#0B1245]',
                      k === 0 && 'rounded-l-xl',
                      k === slices - 1 && 'rounded-r-xl'
                    )}
                    style={{
                      left: u((aspectRatio - share) / 2),
                      width:
                        k === slices - 1 ? u(share) : `calc(${u(share)} + 1px)`,
                      height: u(1),
                      transform: turn(
                        (aspectRatio / 2 - (k + 0.5) * share) * unit
                      ),
                    }}
                  >
                    {item ? (
                      <img
                        src={item.src}
                        alt={k === 0 ? (item.alt ?? '') : ''}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="absolute top-0 max-w-none object-cover"
                        style={{
                          left: u(-k * share),
                          width: u(aspectRatio),
                          height: u(1),
                        }}
                      />
                    ) : null}
                  </div>
                ))
              )}
            </div>
          );
        })}
      </div>

      {children}
    </div>
  );
}

export default TiltedGridHero;
