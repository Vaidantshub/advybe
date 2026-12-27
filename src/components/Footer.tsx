import React from 'react';
import { NAV_LINKS, SERVICES } from '../data/advybeData';
import { AdVybeLogo } from './AdVybeLogo';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/15 bg-[#060922]/94 text-[#F5F4F0]">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <a href="#home" aria-label="AdVybe Home">
                <AdVybeLogo variant="light" />
              </a>
              <p className="mt-5 max-w-[36ch] font-display text-xl font-medium leading-[1.3] tracking-[-0.02em] text-[#F5F4F0]">
                Built for brands that refuse to{' '}
                <span className="font-editorial-italic font-normal">blend in.</span>
              </p>
              <p className="mt-3 max-w-[40ch] text-sm leading-[1.6] text-[#9A9B9F]">
                AdVybe is a digital marketing and creative growth agency in New Delhi helping
                ambitious brands across Delhi NCR and India grow with performance marketing, Meta
                &amp; Google Ads, SEO, Reels editing, branding, and web development.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h3 className="font-display text-xs font-medium uppercase tracking-[0.14em] text-[#9A9B9F]/70">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[#F5F4F0]/80 transition-colors hover:text-[#FF6338]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-medium uppercase tracking-[0.14em] text-[#9A9B9F]/70">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {SERVICES.map((srv) => (
                  <li key={srv.id}>
                    <a
                      href="#services"
                      className="text-[#F5F4F0]/80 transition-colors hover:text-[#FF6338]"
                    >
                      {srv.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-display text-xs font-medium uppercase tracking-[0.14em] text-[#9A9B9F]/70">
                Connect (Placeholders)
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F5F4F0]/80">
                <li>
                  <a href="#contact" className="hover:text-[#FF6338] transition-colors">
                    hello@advybe.example
                  </a>
                </li>
                <li>Instagram — @advybe.studio</li>
                <li>LinkedIn — /company/advybe</li>
                <li>
                  <a
                    href="https://wa.me/919899298398?text=Hi%20AdVybe!%20I%20would%20like%20to%20discuss%20a%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FF6338] transition-colors"
                  >
                    WhatsApp — +91 98992 98398
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-[#9A9B9F]/70 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {currentYear} AdVybe. All rights reserved.</p>
          <p>We turn attention into business growth.</p>
        </div>
      </div>
    </footer>
  );
};
