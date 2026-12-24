import React from 'react';
import { ArrowDown, Snowflake, Ticket } from 'lucide-react';
import { HERO_COPY } from '../data/copy';

export const Hero: React.FC = () => {
  return (
    <section
      id="top"
      className="relative z-10 mx-auto max-w-[1180px] px-5 pt-12 pb-16 sm:px-8 md:pt-16 md:pb-24"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column */}
        <div className="lg:col-span-7">
          <div className="sticker-border sticker-shadow-xs mb-6 inline-flex items-center gap-2 rounded-full bg-pine-soft px-4 py-1.5 text-sm font-bold text-pine -rotate-1">
            <Snowflake className="h-4 w-4 shrink-0" strokeWidth={2.4} />
            <span>{HERO_COPY.pill}</span>
          </div>

          <h1 className="font-display text-5xl font-bold leading-[1.04] tracking-tight text-ink sm:text-6xl lg:text-[4.25rem]">
            {HERO_COPY.headlineBefore}
            <span className="relative inline-block text-xmas-red">
              {HERO_COPY.headlineHighlight}
              <svg
                aria-hidden="true"
                viewBox="0 0 220 20"
                fill="none"
                className="pointer-events-none absolute -bottom-2 left-0 h-4 w-full"
                preserveAspectRatio="none"
              >
                <path
                  d="M4 13C46 4 138 3 216 11"
                  stroke="#F5B841"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <path
                  d="M12 16C58 9 144 8 206 14"
                  stroke="#1F1A17"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            {HERO_COPY.headlineAfter}
          </h1>

          <p className="mt-7 max-w-[54ch] text-lg font-medium leading-relaxed text-ink-muted sm:text-xl">
            {HERO_COPY.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#bucket"
              className="sticker-btn inline-flex items-center gap-2.5 rounded-full bg-fry-gold px-7 py-3.5 font-display text-lg font-semibold text-ink hover:bg-fry-gold-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-xmas-red focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              <span>{HERO_COPY.primaryCta}</span>
              <ArrowDown className="h-5 w-5" strokeWidth={2.5} />
            </a>
            <a
              href="#voucher"
              className="sticker-btn inline-flex items-center gap-2.5 rounded-full bg-paper px-6 py-3.5 font-display text-lg font-semibold text-ink hover:bg-cream-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-xmas-red focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              <Ticket className="h-5 w-5 text-xmas-red" strokeWidth={2.3} />
              <span>{HERO_COPY.secondaryCta}</span>
            </a>
          </div>

          <div className="mt-9 inline-block max-w-full rounded-2xl border-2 border-dashed border-ink bg-paper/90 px-5 py-3.5 sticker-shadow-sm -rotate-[0.8deg]">
            <p className="text-sm font-semibold text-ink sm:text-base">
              <span className="font-display font-bold text-xmas-red">
                {HERO_COPY.giftCard.toLabel}
              </span>{' '}
              {HERO_COPY.giftCard.toValue}{' '}
              <span className="mx-1.5 text-ink-muted/60">·</span>
              <span className="font-display font-bold text-pine">
                {HERO_COPY.giftCard.fromLabel}
              </span>{' '}
              {HERO_COPY.giftCard.fromValue}
            </p>
          </div>
        </div>

        {/* Right Column — Hero Cartoon Bucket Frame */}
        <div className="relative mx-auto w-full max-w-[430px] pb-5 lg:col-span-5 lg:max-w-none">
          <div className="relative">
            {/* Decorative hard rotated card behind */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-2 translate-y-2 rotate-2 rounded-[2rem] border-2 border-ink bg-pine-soft"
            />

            {/* Main square illustration card */}
            <div className="relative sticker-border sticker-shadow-lg overflow-hidden rounded-[2rem] bg-cream p-2.5 sm:p-3">
              <div className="aspect-square w-full overflow-hidden rounded-[1.45rem] border-2 border-ink bg-cream">
                <img
                  src={`${import.meta.env.BASE_URL}images/hero-bucket.jpg`}
                  alt={HERO_COPY.heroImageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Rotated circular "0 calories" sticker */}
            <div
              aria-hidden="false"
              className="sticker-border sticker-shadow-sm animate-gentle-bob absolute -top-5 -right-3 flex h-24 w-24 rotate-12 flex-col items-center justify-center rounded-full bg-xmas-red text-center text-paper sm:-top-6 sm:-right-5 sm:h-28 sm:w-28"
            >
              <span className="font-display text-2xl font-bold leading-none sm:text-3xl">
                {HERO_COPY.stickerCaloriesTop}
              </span>
              <span className="mt-0.5 font-display text-xs font-semibold uppercase tracking-wide sm:text-sm">
                {HERO_COPY.stickerCaloriesBottom}
              </span>
            </div>

            {/* Hanging "12 fries inside" pill badge below */}
            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 -rotate-2">
              <span className="sticker-border sticker-shadow-sm inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-fry-gold px-5 py-2 font-display text-sm font-bold text-ink sm:text-base">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full border-2 border-ink bg-xmas-red"
                />
                {HERO_COPY.badgeCount}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
