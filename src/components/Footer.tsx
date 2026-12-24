import React from 'react';
import { Gift } from 'lucide-react';
import { FOOTER_COPY, SITE_META } from '../data/copy';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 mt-6 border-t-2 border-ink bg-paper/90">
      <div className="mx-auto max-w-[1180px] px-5 py-10 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-3">
            <span className="sticker-border sticker-shadow-xs flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-xmas-red text-paper">
              <Gift className="h-5 w-5" strokeWidth={2.4} />
            </span>
            <div>
              <span className="block font-display text-lg font-bold leading-tight text-ink">
                {SITE_META.wordmark}
              </span>
              <span className="block text-xs font-semibold text-ink-muted">
                {SITE_META.tagline}
              </span>
            </div>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center justify-center gap-5 text-sm font-bold text-ink">
              {SITE_META.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="rounded-md px-1.5 py-1 transition-colors hover:bg-fry-pale/70 hover:text-xmas-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-xmas-red"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 border-t-2 border-dashed border-ink/20 pt-6 text-center">
          <p className="text-sm font-semibold text-ink-muted">
            {FOOTER_COPY.closingLine}
          </p>
        </div>
      </div>
    </footer>
  );
};
