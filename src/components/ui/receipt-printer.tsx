import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from 'framer-motion';
import { cn } from '@/lib/utils';

export interface ReceiptItem {
  name: string;
  quantity?: number;
  /** Price of one */
  price: number;
}

export interface ReceiptPrinterProps {
  store?: string;
  address?: string;
  date?: string;
  orderNumber?: string;
  table?: string;
  message?: string;
  items?: ReceiptItem[];
  taxRate?: number;
  showTax?: boolean;
  /** Optional percentage adjustments (hide row if empty or single 0) */
  tips?: number[];
  defaultTip?: number;
  currency?: string;
  autoPrint?: boolean;
  onPrint?: (total: number) => void;
  onTear?: () => void;
  className?: string;
}

const DEFAULT_ITEMS: ReceiptItem[] = [
  { name: 'Brand Strategy Sprint', quantity: 1, price: 1500 },
  { name: 'Short-Form Video Pack', quantity: 1, price: 2200 },
  { name: 'Campaign Management', quantity: 1, price: 1800 },
];

type Phase = 'idle' | 'printing' | 'printed' | 'torn' | 'leaving';

const TEAR = 74;
const HOLD = 0.24;
const REST = { y: 30, r: -2.2 };
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

const TEETH_DOWN = 'conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg)';
const TEETH_UP = 'conic-gradient(from 135deg at top,#0000,#000 1deg 89deg,#0000 90deg)';

const LINES = 21;
const feed = (() => {
  const at = [0];
  const times = [0];
  const weight = Array.from(
    { length: LINES },
    (_, i) => 1 + ((i * 7) % 5) * 0.13 + (i === 4 || i === 11 || i === 16 ? 0.9 : 0)
  );
  const sum = weight.reduce((a, b) => a + b, 0);
  let t = 0;
  weight.forEach((w, i) => {
    at.push((i + 1) / LINES, (i + 1) / LINES);
    times.push((t + Math.min(0.62, w * 0.6)) / sum, i === LINES - 1 ? 1 : (t + w) / sum);
    t += w;
  });
  return { at, times };
})();

export function ReceiptPrinter({
  store = 'AdVybe Studio',
  address = 'Billing Estimate · No Checkout',
  date = 'Estimate Preview',
  orderNumber = 'EST-01',
  table = 'Monthly',
  message = 'Indicative quote — contact for custom scope',
  items = DEFAULT_ITEMS,
  taxRate = 0,
  showTax = false,
  tips = [],
  defaultTip = 0,
  currency = 'USD',
  autoPrint = true,
  onPrint,
  onTear,
  className,
}: ReceiptPrinterProps) {
  const reduce = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const seen = useInView(root, { once: true, amount: 0.35 });
  const [phase, setPhase] = useState<Phase>('idle');
  const now = useRef<Phase>('idle');
  const [tip, setTip] = useState(defaultTip);
  const go = (p: Phase) => {
    now.current = p;
    setPhase(p);
  };

  const money = (v: number) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: v % 1 === 0 ? 0 : 2,
    }).format(v);
  const plain = (v: number) =>
    new Intl.NumberFormat('en-US', {
      minimumFractionDigits: v % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(v);

  const seed = [...orderNumber].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 9973, 7);
  const subtotal = items.reduce((s, i) => s + i.price * (i.quantity ?? 1), 0);
  const tax = showTax ? Math.round(subtotal * taxRate * 100) / 100 : 0;
  const tipValue = tips.length > 0 ? Math.round(subtotal * tip * 100) / 100 : 0;
  const total = subtotal + tax + tipValue;

  const amount = useMotionValue(total);
  const amountText = useTransform(amount, (v) => money(Math.round(v)));
  useEffect(() => {
    if (reduce) {
      amount.set(total);
      return;
    }
    const a = animate(amount, total, { duration: 0.35, ease: [0.23, 1, 0.32, 1] });
    return () => a.stop();
  }, [total, amount, reduce]);

  const fed = useMotionValue(0);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const r = useMotionValue(0);
  const fade = useMotionValue(1);
  const grip = useMotionValue(0);
  const paper = useTransform(
    [fed, x, y, r],
    ([f, dx, dy, deg]: number[]) =>
      `translate(${dx.toFixed(2)}px, calc(${((f - 1) * 100).toFixed(2)}% + ${dy.toFixed(2)}px)) rotate(${deg.toFixed(2)}deg)`
  );

  const print = useCallback(() => {
    if (now.current !== 'idle') return;
    onPrint?.(total);
    if (reduce) {
      fed.set(1);
      go('printed');
      return;
    }
    go('printing');
    animate(fed, feed.at, {
      duration: 2.1,
      times: feed.times,
      ease: 'linear',
      onComplete: () => go('printed'),
    });
  }, [fed, onPrint, reduce, total]);

  const started = useRef(false);
  useEffect(() => {
    if (!autoPrint || !seen || started.current) return;
    const id = window.setTimeout(() => {
      started.current = true;
      print();
    }, 350);
    return () => window.clearTimeout(id);
  }, [autoPrint, seen, print]);

  const settle = (vx = 0, vy = 0) => {
    const s = reduce
      ? { duration: 0 }
      : { type: 'spring' as const, duration: 0.55, bounce: 0.24 };
    animate(y, REST.y, { ...s, velocity: vy });
    animate(x, 0, { ...s, velocity: vx });
    animate(r, REST.r, s);
  };
  const tear = () => {
    go('torn');
    if ('vibrate' in navigator) navigator.vibrate?.([8, 14, 12]);
    onTear?.();
  };
  const next = () => {
    go('leaving');
    const out = {
      duration: reduce ? 0.12 : 0.24,
      ease: [0.4, 0, 0.8, 0.6] as [number, number, number, number],
    };
    if (!reduce) animate(y, REST.y + 90, out);
    animate(fade, 0, {
      ...out,
      onComplete: () => {
        fed.set(0);
        x.set(0);
        y.set(0);
        r.set(0);
        fade.set(1);
        go('idle');
      },
    });
  };

  const drag = useRef<{
    id: number;
    sx: number;
    sy: number;
    bx: number;
    by: number;
    dx: number;
    dy: number;
    free: boolean;
    held: number;
  } | null>(null);

  const follow = () => {
    const d = drag.current;
    if (!d) return;
    if (!d.free) {
      const pull = d.dy < 0 ? d.dy * 0.06 : d.dy * HOLD;
      y.set(pull);
      x.set(d.dx * 0.03);
      r.set(clamp(-d.dx * 0.014 * clamp(d.dy / TEAR, 0, 1), -2.4, 2.4));
    } else {
      const g = grip.get();
      y.set(d.by + d.dy - g * d.held);
      x.set(d.bx + d.dx * (1 - g * 0.97));
      r.set(clamp(d.dx * 0.035, -9, 9) * (1 - g) + r.get() * g);
    }
  };
  useMotionValueEvent(grip, 'change', follow);

  const down = (e: PointerEvent<HTMLDivElement>) => {
    if ((phase !== 'printed' && phase !== 'torn') || drag.current || (e.pointerType === 'mouse' && e.button !== 0))
      return;
    e.currentTarget.setPointerCapture(e.pointerId);
    [x, y, r].forEach((m) => m.stop());
    grip.stop();
    grip.set(0);
    drag.current = {
      id: e.pointerId,
      sx: e.clientX,
      sy: e.clientY,
      bx: x.get(),
      by: phase === 'torn' ? y.get() : 0,
      dx: 0,
      dy: 0,
      free: phase === 'torn',
      held: 0,
    };
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    d.dx = e.clientX - d.sx;
    d.dy = e.clientY - d.sy;
    if (!d.free && d.dy > TEAR) {
      d.held = d.dy * (1 - HOLD);
      d.free = true;
      grip.set(1);
      if (reduce) grip.set(0);
      else animate(grip, 0, { type: 'spring', duration: 0.32, bounce: 0.2 });
      tear();
    }
    follow();
  };
  const up = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    grip.stop();
    if (d.free) {
      settle(x.getVelocity(), y.getVelocity());
      return;
    }
    const s = { type: 'spring' as const, duration: 0.4, bounce: 0.3 };
    animate(y, 0, s);
    animate(x, 0, s);
    animate(r, 0, s);
  };

  const action = {
    idle: 'Print estimate',
    printing: 'Printing',
    printed: 'Tear off',
    torn: 'New estimate',
    leaving: 'New estimate',
  }[phase];

  const press = () => {
    if (phase === 'idle') print();
    else if (phase === 'printed') {
      tear();
      settle(0, 260);
    } else if (phase === 'torn') next();
  };

  const status = {
    idle: 'Ready',
    printing: 'Printing',
    printed: 'Pull to tear',
    torn: 'Saved copy',
    leaving: 'Ready',
  }[phase];

  const out = phase === 'printed' || phase === 'torn';
  const cut = phase === 'torn' || phase === 'leaving';
  const rule = 'my-3 border-t border-dashed border-[#141A33]/30';
  const line = 'flex justify-between gap-4';

  return (
    <div ref={root} className={cn('relative w-full max-w-[360px] select-none pb-10', className)}>
      {/* Printer Chassis — tuned to AdVybe cobalt-blue anodized aesthetic */}
      <motion.div
        className="relative rounded-[30px] bg-[linear-gradient(180deg,#1F30A8,#121D6B_48%,#0B1245)] p-4 pb-9 text-[#F5F4F0] shadow-[inset_0_1.5px_0_rgba(255,255,255,0.32),inset_0_-3px_6px_rgba(0,0,0,0.45),0_32px_54px_-22px_rgba(4,8,40,0.85)]"
        animate={{ y: phase === 'printing' && !reduce ? [0, 0.7, 0, 0.5, 0] : 0 }}
        transition={phase === 'printing' ? { duration: 0.22, repeat: Infinity, ease: 'linear' } : { duration: 0.1 }}
      >
        {/* Display Screen */}
        <div className="flex h-[78px] items-center justify-between rounded-[18px] bg-[#060A24] px-4 shadow-[inset_0_2px_7px_rgba(0,0,0,0.9),0_1px_0_rgba(255,255,255,0.16)]">
          <div>
            <p className="text-[11.5px] uppercase tracking-[0.08em] text-[#BFD2FF]/75">Est. Total</p>
            <motion.p className="font-display text-[28px] font-semibold leading-8 tracking-[-0.035em] tabular-nums text-white">
              {amountText}
            </motion.p>
          </div>
          <p role="status" className="flex items-center gap-2 text-[12.5px] text-[#BFD2FF]">
            {status}
            <span
              aria-hidden
              className={cn(
                'size-2 rounded-full transition-[background-color,box-shadow] duration-200',
                phase === 'printing'
                  ? 'animate-pulse bg-[#FF6338] shadow-[0_0_8px_#FF6338]'
                  : 'bg-[#BFD2FF] shadow-[0_0_8px_rgba(191,210,255,0.85)]'
              )}
            />
          </p>
        </div>

        {/* Optional Adjustment Row */}
        {tips.length > 0 && (
          <div className="mt-3 flex items-center gap-2">
            <div role="radiogroup" aria-label="Adjustment" className="flex flex-1 gap-1.5">
              {tips.map((t) => (
                <button
                  key={t}
                  type="button"
                  role="radio"
                  aria-checked={tip === t}
                  disabled={phase !== 'idle'}
                  onClick={() => setTip(t)}
                  className={cn(
                    'h-10 flex-1 rounded-[12px] text-[12.5px] font-semibold tabular-nums outline-none transition-all duration-100 focus-visible:ring-2 focus-visible:ring-white cursor-pointer',
                    tip === t
                      ? 'translate-y-[1px] bg-[#080E36] text-white shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)]'
                      : 'bg-[#293BBD] text-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_2.5px_0_#0A1142]',
                    phase !== 'idle' && tip !== t && 'opacity-50'
                  )}
                >
                  {t ? `${Math.round(t * 100)}%` : 'None'}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Print / Tear / Reset Button */}
        <button
          type="button"
          onClick={press}
          aria-disabled={phase === 'printing' || phase === 'leaving'}
          className={cn(
            'relative mt-3 h-[50px] w-full overflow-hidden rounded-[15px] bg-[linear-gradient(180deg,#FFFFFF,#E8EEFF)] font-display text-[15px] font-semibold tracking-[-0.015em] text-[#0B1245] shadow-[inset_0_1px_0_#fff,0_3px_0_#080E38,0_10px_16px_-6px_rgba(0,0,0,0.5)] outline-none transition-[transform,box-shadow] duration-100 active:translate-y-[2px] active:shadow-[inset_0_1px_0_#fff,0_1px_0_#080E38] focus-visible:ring-2 focus-visible:ring-white cursor-pointer',
            phase === 'printing' && 'cursor-default'
          )}
        >
          <AnimatePresence initial={false}>
            <motion.span
              key={action}
              className={cn('absolute inset-0 grid place-items-center', phase === 'printing' && 'text-[#0B1245]/60')}
              initial={{ opacity: 0, y: reduce ? 0 : 10, filter: 'blur(3px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: reduce ? 0 : -10, filter: 'blur(3px)' }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            >
              {action}
            </motion.span>
          </AnimatePresence>
        </button>

        {/* Paper Slot */}
        <div
          aria-hidden
          className="absolute inset-x-6 bottom-[13px] h-[11px] rounded-full bg-[#04071A] shadow-[inset_0_2px_4px_#000,0_1px_0_rgba(255,255,255,0.22)]"
        >
          {cut && (
            <span
              className="absolute inset-x-[15px] top-[5px] h-[8px] bg-[#E8EEFF]"
              style={{
                mask: `${TEETH_DOWN} 50%/9px 100%`,
                WebkitMask: `${TEETH_DOWN} 50%/9px 100%`,
              }}
            />
          )}
        </div>
      </motion.div>

      {/* Thermal Paper Estimate */}
      <div className="relative -mt-[19px] px-[34px]" style={{ clipPath: 'inset(0 -80px -260px -80px)' }}>
        <motion.div
          role="group"
          aria-label={`Billing estimate from ${store}`}
          aria-hidden={!out}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          style={{ transform: paper, opacity: fade, transformOrigin: '50% 0%' }}
          className={cn(
            'will-change-transform',
            out && 'cursor-grab active:cursor-grabbing',
            phase === 'printed' ? 'touch-none' : 'touch-pan-y'
          )}
        >
          <div className="[filter:drop-shadow(0_1px_1px_rgba(4,8,40,0.25))_drop-shadow(0_18px_20px_rgba(4,8,40,0.35))]">
            {!cut && <span aria-hidden className="absolute inset-x-0 -top-12 h-[49px] bg-[#F2F5FF]" />}
            <div
              className="relative bg-[linear-gradient(180deg,#EEF2FF,#FFFFFF_38%,#F4F6FC)] px-5 pb-8 pt-7 font-mono text-[12px] leading-[19px] text-[#141A33]"
              style={
                cut
                  ? {
                      mask: `${TEETH_UP} top/9px 51% repeat-x,${TEETH_DOWN} bottom/9px 51% repeat-x`,
                      WebkitMask: `${TEETH_UP} top/9px 51% repeat-x,${TEETH_DOWN} bottom/9px 51% repeat-x`,
                    }
                  : {
                      mask: `${TEETH_DOWN} 50%/9px 100%`,
                      WebkitMask: `${TEETH_DOWN} 50%/9px 100%`,
                    }
              }
            >
              <p className="text-center font-display text-[19px] font-bold leading-6 tracking-[-0.03em] text-[#0B1245]">
                {store}
              </p>
              <p className="mt-0.5 text-center text-[11px] text-[#4C567A]">{address}</p>
              <div className={rule} />
              <p className={line}>
                <span>Ref {orderNumber}</span>
                <span>{table}</span>
              </p>
              <p className="text-[#4C567A]">{date}</p>
              <div className={rule} />
              {items.map((i) => (
                <p key={i.name} className={line}>
                  <span className="truncate">
                    {i.quantity && i.quantity > 1 ? `${i.quantity}× ` : ''}
                    {i.name}
                  </span>
                  <span className="tabular-nums">{plain(i.price * (i.quantity ?? 1))}</span>
                </p>
              ))}
              <div className={rule} />
              <p className={line}>
                <span>Subtotal</span>
                <span className="tabular-nums">{plain(subtotal)}</span>
              </p>
              {showTax && (
                <p className={line}>
                  <span>Tax {+(taxRate * 100).toFixed(2)}%</span>
                  <span className="tabular-nums">{plain(tax)}</span>
                </p>
              )}
              {tips.length > 0 && tip > 0 && (
                <p className={line}>
                  <span>Add-on {Math.round(tip * 100)}%</span>
                  <span className="tabular-nums">{plain(tipValue)}</span>
                </p>
              )}
              <p className={cn(line, 'mt-1.5 text-[16px] font-bold leading-6 text-[#0B1245]')}>
                <span>Est. Total</span>
                <span className="tabular-nums tracking-[-0.03em]">{money(total)}</span>
              </p>
              <svg viewBox="0 0 220 34" preserveAspectRatio="none" className="mt-4 h-[34px] w-full" aria-hidden>
                {Array.from({ length: 55 }, (_, i) => (
                  <rect
                    key={i}
                    x={i * 4}
                    width={[1.3, 2.6, 1.3, 3.2, 0, 2][(i * 13 + seed + ((i * i) % 7)) % 6]}
                    height={34}
                    fill="#141A33"
                  />
                ))}
              </svg>
              <p className="mt-2 text-center text-[10.5px] leading-4 text-[#4C567A]">{message}</p>
            </div>
          </div>
        </motion.div>
        <span
          aria-hidden
          className={cn(
            'pointer-events-none absolute inset-x-[34px] top-0 h-[18px] bg-[linear-gradient(180deg,rgba(4,8,40,0.45),rgba(4,8,40,0))] transition-opacity duration-150',
            (phase === 'idle' || cut) && 'opacity-0'
          )}
        />
      </div>
    </div>
  );
}

export default ReceiptPrinter;
