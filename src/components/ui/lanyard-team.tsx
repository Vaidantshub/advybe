'use client';

/**
 * Lanyard Team — interactive team section where every member hangs on a lanyard.
 * Drag a badge and let go, brush past it, or click to flip it for the bio.
 * Zero dependencies (React + Tailwind), RTL-ready, keyboard accessible,
 * respects prefers-reduced-motion.
 */
import * as React from 'react';

export type LanyardLink = { label: string; href: string };

export type LanyardMember = {
  id?: string;
  name: string;
  role: string;
  /** Image URL. Falls back to initials on the badge colour. */
  avatar?: string;
  /** Badge + strap colour. Defaults to a palette colour. */
  accent?: string;
  location?: string;
  bio?: string;
  skills?: string[];
  links?: LanyardLink[];
  /** Printed on the badge, e.g. "042". Generated from the name when empty. */
  badgeNumber?: string;
};

export type LanyardLabels = {
  flip: string;
  flipBack: string;
  about: string;
  access: string;
};

export type LanyardTeamProps = Omit<React.HTMLAttributes<HTMLElement>, 'title'> & {
  members: LanyardMember[];
  eyebrow?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Printed along every strap and on the badge band. */
  event?: string;
  /** Gentle idle sway. */
  breeze?: boolean;
  /** Badges drop in on first view. */
  entrance?: boolean;
  labels?: Partial<LanyardLabels>;
};

const DEFAULT_LABELS: LanyardLabels = {
  flip: 'Flip badge',
  flipBack: 'Show front',
  about: 'About',
  access: 'All access',
};

const PALETTE = ['#2027F2', '#3458D4', '#FF6338', '#1B2D9E', '#3E63DD', '#141E6B'];

const cx = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(' ');
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

function hashString(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seeded(seed: number) {
  let s = seed || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function initialsOf(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

function FlipIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 12a9 9 0 0 1 15.36-6.36L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-15.36 6.36L3 16" />
      <path d="M8 16H3v5" />
    </svg>
  );
}

function DotCode({ seed, className }: { seed: number; className?: string }) {
  const rand = seeded(seed);
  const cells: Array<{ x: number; y: number }> = [];
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 6; c++) {
      const corner = (r < 2 && c < 2) || (r < 2 && c > 3) || (r > 3 && c < 2);
      if (corner || rand() > 0.42) cells.push({ x: c * 6 + 1, y: r * 6 + 1 });
    }
  }
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true" className={className} fill="currentColor">
      {cells.map((cell, idx) => (
        <rect key={idx} x={cell.x} y={cell.y} width="4" height="4" rx="0.8" />
      ))}
    </svg>
  );
}

type PendulumState = {
  angle: number;
  vel: number;
  stretch: number;
  stretchVel: number;
  dragging: boolean;
  startX: number;
  startY: number;
  moved: boolean;
  phase: number;
};

export function LanyardTeam({
  members,
  eyebrow = 'Team',
  title = 'The people behind the work.',
  description,
  event = 'ADVYBE STUDIO',
  breeze = true,
  entrance = true,
  labels: labelOverrides,
  className,
  ...rest
}: LanyardTeamProps) {
  const labels = { ...DEFAULT_LABELS, ...labelOverrides };
  const uid = React.useId();
  const sectionRef = React.useRef<HTMLElement>(null);
  const itemRefs = React.useRef<Array<HTMLDivElement | null>>([]);
  const stateRefs = React.useRef<PendulumState[]>([]);
  const [flipped, setFlipped] = React.useState<Record<number, boolean>>({});
  const [imgErrors, setImgErrors] = React.useState<Record<number, boolean>>({});
  const [entered, setEntered] = React.useState(!entrance);
  const [reduced, setReduced] = React.useState(false);

  if (stateRefs.current.length !== members.length) {
    stateRefs.current = members.map((m, i) => ({
      angle: 0,
      vel: 0,
      stretch: 0,
      stretchVel: 0,
      dragging: false,
      startX: 0,
      startY: 0,
      moved: false,
      phase: (hashString(m.id ?? m.name) % 628) / 100 + i * 0.9,
    }));
  }

  React.useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  React.useEffect(() => {
    if (!entrance || entered) return;
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setEntered(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setEntered(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [entrance, entered]);

  React.useEffect(() => {
    if (reduced) {
      itemRefs.current.forEach((el) => {
        if (el) el.style.transform = '';
      });
      return;
    }

    let raf = 0;
    let last = performance.now();
    let visible = true;

    const io =
      typeof IntersectionObserver !== 'undefined' && sectionRef.current
        ? new IntersectionObserver(
            ([entry]) => {
              visible = !!entry?.isIntersecting;
            },
            { rootMargin: '120px 0px' }
          )
        : null;
    if (io && sectionRef.current) io.observe(sectionRef.current);

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!visible) {
        last = now;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      const t = now / 1000;

      for (let i = 0; i < stateRefs.current.length; i++) {
        const s = stateRefs.current[i];
        const el = itemRefs.current[i];
        if (!el) continue;

        if (!s.dragging) {
          const breezeTarget = breeze ? Math.sin(t * 0.9 + s.phase) * 2.1 : 0;
          const acc = (breezeTarget - s.angle) * 18 - s.vel * 3.1;
          s.vel += acc * dt;
          s.angle += s.vel * dt;

          const sAcc = -s.stretch * 28 - s.stretchVel * 5.2;
          s.stretchVel += sAcc * dt;
          s.stretch += s.stretchVel * dt;
        }

        el.style.transform = `translate3d(0, ${s.stretch.toFixed(2)}px, 0) rotate(${s.angle.toFixed(2)}deg)`;
      }
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
    };
  }, [breeze, reduced, members.length]);

  const toggleFlip = (i: number) => {
    setFlipped((prev) => ({ ...prev, [i]: !prev[i] }));
  };

  const handlePointerDown = (i: number, e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('a, button')) return;
    const s = stateRefs.current[i];
    if (!s || reduced) return;
    s.dragging = true;
    s.moved = false;
    s.startX = e.clientX;
    s.startY = e.clientY;
    s.vel = 0;
    s.stretchVel = 0;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (i: number, e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRefs.current[i];
    if (!s || !s.dragging) return;
    const dx = e.clientX - s.startX;
    const dy = e.clientY - s.startY;
    if (Math.hypot(dx, dy) > 6) s.moved = true;
    s.angle = clamp(-dx * 0.16, -24, 24);
    s.stretch = clamp(dy * 0.25, -14, 34);
  };

  const handlePointerUp = (i: number, e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRefs.current[i];
    if (!s || !s.dragging) return;
    s.dragging = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    if (!s.moved) toggleFlip(i);
  };

  const handlePointerEnter = (i: number, e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRefs.current[i];
    if (!s || s.dragging || reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const side = e.clientX < rect.left + rect.width / 2 ? 1 : -1;
    s.vel += side * 26;
  };

  return (
    <section
      ref={sectionRef}
      aria-describedby={`${uid}-hint`}
      className={cx(
        'hairline-t relative overflow-x-clip bg-[#070B2A]/82 md:bg-[#070B2A]/62 py-20 sm:py-28 lg:py-32 md:backdrop-blur-xs',
        className
      )}
      {...rest}
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[680px]">
            {eyebrow ? (
              <p className="font-display text-xs font-medium uppercase tracking-[0.14em] text-[#BFD2FF]/80">
                {eyebrow}
              </p>
            ) : null}
            {title ? (
              <h2
                data-silk-anchor
                className="mt-3 font-display text-[clamp(2rem,4vw,3.35rem)] font-bold leading-[1.06] tracking-[-0.035em] text-white"
              >
                {title}
              </h2>
            ) : null}
          </div>
          {description ? (
            <p className="max-w-[44ch] text-sm sm:text-base leading-[1.6] text-[#DCE4FF]/78">
              {description}
            </p>
          ) : null}
        </div>

        {/* Overhead rail that every lanyard clips onto */}
        <div className="relative mt-14 sm:mt-16">
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-x-0 top-[9px] h-[3px] rounded-full bg-gradient-to-r from-white/10 via-[#BFD2FF]/45 to-white/10"
          />

          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {members.map((m, i) => {
              const seed = hashString(m.id ?? `${m.name}-${i}`);
              const accent = m.accent ?? PALETTE[i % PALETTE.length];
              const badgeNo = m.badgeNumber ?? String((seed % 900) + 100);
              const isFlipped = !!flipped[i];
              const showPhoto = !!m.avatar && !imgErrors[i];

              return (
                <div
                  key={m.id ?? `${m.name}-${i}`}
                  className={cx(
                    'flex flex-col items-center transition-all duration-700 ease-out',
                    entered
                      ? 'translate-y-0 opacity-100'
                      : '-translate-y-10 opacity-0'
                  )}
                  style={{ transitionDelay: entered ? `${i * 90}ms` : '0ms' }}
                >
                  {/* Mounting pin on the rail */}
                  <div
                    aria-hidden="true"
                    className="relative z-20 h-5 w-5 rounded-full border-2 border-[#BFD2FF]/70 bg-[#070B2A] shadow-[0_0_0_4px_rgba(32,39,242,0.28)]"
                  />

                  {/* Pendulum pivot */}
                  <div
                    ref={(el) => {
                      itemRefs.current[i] = el;
                    }}
                    onPointerDown={(e) => handlePointerDown(i, e)}
                    onPointerMove={(e) => handlePointerMove(i, e)}
                    onPointerUp={(e) => handlePointerUp(i, e)}
                    onPointerCancel={(e) => handlePointerUp(i, e)}
                    onPointerEnter={(e) => handlePointerEnter(i, e)}
                    className="relative flex w-full max-w-[280px] origin-top cursor-grab flex-col items-center select-none touch-pan-y active:cursor-grabbing will-change-transform"
                  >
                    {/* Woven lanyard strap */}
                    <div
                      aria-hidden="true"
                      className="relative flex h-24 w-9 items-center justify-center overflow-hidden shadow-[inset_0_0_10px_rgba(0,0,0,0.28)]"
                      style={{ backgroundColor: accent }}
                    >
                      <span className="-rotate-90 whitespace-nowrap font-display text-[8px] font-bold uppercase tracking-[0.22em] text-white/85">
                        {event}
                      </span>
                    </div>

                    {/* Metal clasp */}
                    <div
                      aria-hidden="true"
                      className="-mt-1 z-10 flex flex-col items-center"
                    >
                      <div className="h-3.5 w-11 rounded-sm bg-gradient-to-b from-[#E6EEFF] via-[#B4C4EC] to-[#6879A8] shadow-[0_3px_8px_rgba(0,0,0,0.45)]" />
                      <div className="-mt-0.5 h-3 w-3 rounded-full border-2 border-[#BFD2FF] bg-[#0B1245]" />
                    </div>

                    {/* 3D flippable badge */}
                    <div className="-mt-1.5 w-full [perspective:1200px]">
                      <div
                        className={cx(
                          'relative min-h-[372px] w-full transition-transform duration-500 [transform-style:preserve-3d] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]',
                          isFlipped && '[transform:rotateY(180deg)]'
                        )}
                      >
                        {/* Front face */}
                        <div className="absolute inset-0 flex flex-col overflow-hidden rounded-[20px] border border-white/18 bg-[#0A1142] shadow-[0_24px_60px_rgba(3,6,28,0.58)] [backface-visibility:hidden]">
                          {/* Top punch slot + accent header */}
                          <div
                            className="relative flex items-center justify-between px-4 pt-6 pb-3 text-white"
                            style={{ backgroundColor: accent }}
                          >
                            <div
                              aria-hidden="true"
                              className="absolute left-1/2 top-2 h-2 w-12 -translate-x-1/2 rounded-full bg-[#070B2A]/75 ring-1 ring-white/25"
                            />
                            <span className="font-display text-[10px] font-bold uppercase tracking-[0.16em] text-white/90">
                              {event}
                            </span>
                            <span className="font-mono text-[11px] font-semibold tracking-wider text-white/90">
                              #{badgeNo}
                            </span>
                          </div>

                          {/* Avatar / Monogram */}
                          <div className="flex flex-1 flex-col items-center justify-between p-5 text-center">
                            <div className="mt-2 flex flex-col items-center">
                              <div
                                className="relative h-28 w-28 overflow-hidden rounded-full border-2 p-1 shadow-[0_12px_30px_rgba(0,0,0,0.4)]"
                                style={{ borderColor: accent }}
                              >
                                {showPhoto ? (
                                  <img
                                    src={m.avatar}
                                    alt={m.name}
                                    loading="lazy"
                                    decoding="async"
                                    onError={() =>
                                      setImgErrors((prev) => ({ ...prev, [i]: true }))
                                    }
                                    className="h-full w-full rounded-full object-cover"
                                  />
                                ) : (
                                  <div
                                    className="grid h-full w-full place-items-center rounded-full font-display text-3xl font-extrabold tracking-tight text-white"
                                    style={{ backgroundColor: accent }}
                                  >
                                    {initialsOf(m.name)}
                                  </div>
                                )}
                              </div>

                              <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.02em] text-white">
                                {m.name}
                              </h3>
                              <p className="mt-1 text-xs font-medium uppercase tracking-[0.1em] text-[#BFD2FF]">
                                {m.role}
                              </p>
                              {m.location ? (
                                <p className="mt-2 text-xs text-[#DCE4FF]/65">{m.location}</p>
                              ) : null}
                            </div>

                            <div className="mt-5 flex w-full items-center justify-between border-t border-white/12 pt-3.5">
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/8 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#E6EEFF]">
                                <span
                                  className="h-1.5 w-1.5 rounded-full"
                                  style={{ backgroundColor: accent }}
                                />
                                {labels.access}
                              </span>
                              <button
                                type="button"
                                onClick={() => toggleFlip(i)}
                                aria-label={`${labels.flip}: ${m.name}`}
                                aria-pressed={isFlipped}
                                className="grid size-8 place-items-center rounded-full border border-white/18 text-[#DCE4FF] outline-none transition-colors hover:border-white/40 hover:text-white focus-visible:ring-2 focus-visible:ring-[#BFD2FF] cursor-pointer"
                              >
                                <FlipIcon className="size-4" />
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Back face */}
                        <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[20px] border border-white/18 bg-[#0E1757] p-5 text-white shadow-[0_24px_60px_rgba(3,6,28,0.62)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                          <div>
                            <div className="flex items-center justify-between border-b border-white/12 pb-3">
                              <span className="font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-[#BFD2FF]">
                                {labels.about}
                              </span>
                              <span className="font-mono text-[11px] text-[#DCE4FF]/65">
                                #{badgeNo}
                              </span>
                            </div>

                            <h3 className="mt-4 font-display text-lg font-bold tracking-[-0.02em] text-white">
                              {m.name}
                            </h3>
                            <p className="mt-2 text-xs sm:text-[13px] leading-[1.6] text-[#DCE4FF]/82">
                              {m.bio ?? 'Dedicated AdVybe specialist focused on strategy, creative execution, and measurable brand growth.'}
                            </p>

                            {m.skills && m.skills.length > 0 ? (
                              <div className="mt-4 flex flex-wrap gap-1.5">
                                {m.skills.map((skill) => (
                                  <span
                                    key={skill}
                                    className="rounded-full border border-white/14 bg-white/7 px-2.5 py-1 text-[10px] font-medium text-[#E6EEFF]"
                                  >
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            ) : null}
                          </div>

                          <div className="mt-5 flex items-end justify-between border-t border-white/12 pt-3.5">
                            <div className="flex flex-wrap gap-2">
                              {m.links?.map((link) => (
                                <a
                                  key={link.label}
                                  href={link.href}
                                  target={link.href.startsWith('http') ? '_blank' : undefined}
                                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                  className="inline-flex items-center gap-1 rounded-full border border-white/18 bg-white/6 px-2.5 py-1 text-[10px] font-medium text-[#E6EEFF] transition-colors hover:bg-white/14"
                                >
                                  <span>{link.label}</span>
                                  <svg
                                    viewBox="0 0 12 12"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.4"
                                    aria-hidden="true"
                                    className="size-2.5"
                                  >
                                    <path d="M3 9 9 3M4.5 3H9v4.5" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                </a>
                              ))}
                            </div>

                            <div className="flex flex-col items-end gap-2">
                              <DotCode seed={seed} className="size-10 text-[#BFD2FF]/80" />
                              <button
                                type="button"
                                onClick={() => toggleFlip(i)}
                                aria-label={`${labels.flipBack}: ${m.name}`}
                                aria-pressed={isFlipped}
                                className="grid size-8 place-items-center rounded-full border border-white/18 text-[#DCE4FF] outline-none transition-colors hover:border-white/40 hover:text-white focus-visible:ring-2 focus-visible:ring-[#BFD2FF] cursor-pointer"
                              >
                                <FlipIcon className="size-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <span id={`${uid}-hint`} className="sr-only">
        Drag a badge to swing it, or use the flip button to read the back.
      </span>
    </section>
  );
}

export default LanyardTeam;
