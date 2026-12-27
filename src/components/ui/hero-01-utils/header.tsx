import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AdVybeLogo } from '@/components/AdVybeLogo';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export interface NavigationSection {
  title: string;
  href: string;
  isActive?: boolean;
}

interface HeaderProps {
  navigationData: NavigationSection[];
}

export default function Header({ navigationData }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTitle, setActiveTitle] = useState<string>(
    () => navigationData.find((item) => item.isActive)?.title ?? navigationData[0]?.title ?? ''
  );
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 28;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#070B2A]/92 md:bg-[#070B2A]/85 md:backdrop-blur-md border-b border-white/[0.1] py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#home"
          data-silk-anchor
          onClick={() => setActiveTitle('Home')}
          className="rounded-sm focus-visible:outline-2"
          aria-label="AdVybe Home"
        >
          <AdVybeLogo variant="light" />
        </a>

        {/* Centered Dark Pill Nav matching screenshot */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 rounded-full border border-white/15 bg-[#080D34]/80 p-1.5 lg:backdrop-blur-md"
        >
          {navigationData.map((item) => {
            const isActive = activeTitle === item.title;
            return (
              <a
                key={item.title}
                href={item.href}
                data-silk-anchor
                onClick={() => setActiveTitle(item.title)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#2027F2] text-white'
                    : 'text-[#DCE4FF]/75 hover:text-white'
                }`}
              >
                {item.title}
              </a>
            );
          })}
        </nav>

        {/* Right White Pill CTA with circular dark ArrowUpRight badge */}
        <div className="hidden lg:flex items-center">
          <a
            href="#contact"
            data-silk-anchor
            className="group inline-flex items-center gap-3 rounded-full bg-[#F5F4F0] pl-5 pr-1.5 py-1.5 font-display text-xs font-semibold text-[#090A0B] transition-colors duration-200 hover:bg-[#FF6338]"
          >
            <span>Let&apos;s Collaborate</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#090A0B] text-[#F5F4F0] transition-transform duration-200 group-hover:rotate-45">
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-[#F5F4F0] lg:hidden cursor-pointer"
          aria-expanded={mobileOpen}
          aria-controls="agency-mobile-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="agency-mobile-menu"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[72px] bottom-0 z-40 flex flex-col justify-between bg-[#090A0B] px-6 py-8 border-t border-white/10 lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {navigationData.map((item, idx) => (
                <a
                  key={item.title}
                  href={item.href}
                  onClick={() => {
                    setActiveTitle(item.title);
                    setMobileOpen(false);
                  }}
                  className="flex items-baseline justify-between border-b border-white/10 py-4 font-display text-2xl font-medium tracking-[-0.02em] text-[#F5F4F0]"
                >
                  <span>{item.title}</span>
                  <span className="text-xs font-sans text-[#9A9B9F]">0{idx + 1}</span>
                </a>
              ))}
            </nav>

            <div className="space-y-4 pt-6">
              <p className="text-sm text-[#9A9B9F]">We turn attention into business growth.</p>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-between rounded-full bg-[#F5F4F0] pl-6 pr-2 py-2 font-display text-base font-semibold text-[#090A0B]"
              >
                <span>Let&apos;s Collaborate</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#090A0B] text-[#F5F4F0]">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
