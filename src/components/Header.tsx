import React from 'react';
import { Gift } from 'lucide-react';
import { SITE_META } from '../data/copy';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-cream/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-2.5 px-4 py-3 sm:gap-4 sm:px-8 sm:py-3.5">
        <a
          href="#top"
          className="group flex min-w-0 items-center gap-2.5 sm:gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-xmas-red focus-visible:ring-offset-2 focus-visible:ring-offset-cream rounded-xl"
        >
          <span className="sticker-border sticker-shadow-xs flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-xmas-red text-paper transition-transform duration-150 group-hover:-rotate-6 sm:h-11 sm:w-11">
            <Gift className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.4} />
          </span>
          <span className="min-w-0">
            <span className="block whitespace-nowrap font-display text-[15px] font-bold leading-tight text-ink sm:text-xl">
              {SITE_META.wordmark}
            </span>
            <span className="block whitespace-nowrap text-[11px] font-semibold text-ink-muted sm:text-xs">
              {SITE_META.tagline}
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="flex shrink-0 items-center gap-3 md:gap-6"
        >
          <ul className="hidden items-center gap-6 md:flex">
            {SITE_META.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-lg px-2 py-1 text-sm font-bold text-ink transition-colors hover:bg-fry-pale/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-xmas-red"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#bucket"
            className="sticker-btn inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-fry-gold px-3.5 py-2 font-display text-[13px] font-semibold text-ink hover:bg-fry-gold-hover sm:px-5 sm:py-2.5 sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-xmas-red focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
          >
            <Gift className="hidden h-4 w-4 sm:inline" strokeWidth={2.4} />
            {SITE_META.headerCta}
          </a>
        </nav>
      </div>
    </header>
  );
};
