import React from 'react';
import { ArrowUp, Lock, LockOpen } from 'lucide-react';
import { FRIES, VOUCHER_COPY } from '../data/copy';

interface VoucherProps {
  eatenCount: number;
}

export const Voucher: React.FC<VoucherProps> = ({ eatenCount }) => {
  const total = FRIES.length;
  const remaining = Math.max(0, total - eatenCount);
  const isUnlocked = remaining === 0;
  const progressPercent = Math.round((eatenCount / total) * 100);

  return (
    <section
      id="voucher"
      className="relative z-10 mx-auto max-w-[1180px] scroll-mt-24 px-5 py-14 sm:px-8 md:py-20"
    >
      <div className="mb-8 flex flex-col gap-2 text-center md:mb-10">
        <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-pine">
          {VOUCHER_COPY.eyebrow}
        </span>
        <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl lg:text-[2.75rem]">
          {VOUCHER_COPY.sectionTitle}
        </h2>
      </div>

      {/* Ticket wrapper */}
      <div className="relative mx-auto max-w-[960px]">
        <div
          className={`relative sticker-border sticker-shadow-lg overflow-hidden rounded-[2rem] bg-paper ${
            isUnlocked ? 'animate-voucher-reveal' : ''
          }`}
        >
          {/* Decorative ticket content — blurred & dimmed while locked */}
          <div
            aria-hidden={!isUnlocked}
            className={`transition-all duration-500 ${
              isUnlocked
                ? 'blur-0 opacity-100 select-auto'
                : 'pointer-events-none select-none blur-[7px] opacity-45'
            }`}
          >
            {/* Top portion */}
            <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <span className="rounded-full border-2 border-ink bg-xmas-red px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-paper">
                    {VOUCHER_COPY.voucherEyebrow}
                  </span>
                  <span className="font-mono text-xs font-bold text-ink-muted">
                    {VOUCHER_COPY.voucherNo}
                  </span>
                </div>

                <h3 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
                  {VOUCHER_COPY.unlockedTitle}
                </h3>

                <p className="mt-3 text-sm font-medium leading-relaxed text-ink-muted sm:text-base">
                  {VOUCHER_COPY.finePrint}
                </p>

                {/* Two info cells */}
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {VOUCHER_COPY.cells.map((cell) => (
                    <div
                      key={cell.label}
                      className="rounded-2xl border-2 border-ink bg-cream px-4 py-3"
                    >
                      <span className="block text-[11px] font-extrabold uppercase tracking-[0.12em] text-ink-muted">
                        {cell.label}
                      </span>
                      <span className="mt-0.5 block font-display text-lg font-bold text-ink">
                        {cell.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right square voucher illustration */}
              <div className="mx-auto w-full max-w-[270px] lg:col-span-5 lg:max-w-[290px]">
                <div className="sticker-border sticker-shadow overflow-hidden rounded-3xl bg-cream p-2.5 rotate-1">
                  <div className="aspect-square w-full overflow-hidden rounded-2xl border-2 border-ink bg-cream">
                    <img
                      src={`${import.meta.env.BASE_URL}images/voucher-bucket.jpg`}
                      alt={VOUCHER_COPY.imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Dashed tear line with semicircular ticket notches */}
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className="h-7 w-7 -translate-x-1/2 rounded-full border-2 border-ink bg-cream"
              />
              <div className="flex-1 border-t-2 border-dashed border-ink/50" />
              <span
                aria-hidden="true"
                className="h-7 w-7 translate-x-1/2 rounded-full border-2 border-ink bg-cream"
              />
            </div>

            {/* Bottom stub strip */}
            <div className="flex flex-col items-start justify-between gap-4 bg-cream/65 px-6 py-5 sm:flex-row sm:items-center sm:px-9">
              <div>
                <span className="block text-[11px] font-extrabold uppercase tracking-[0.12em] text-ink-muted">
                  {VOUCHER_COPY.codeLabel}
                </span>
                <span className="mt-0.5 block font-mono text-2xl font-bold tracking-wider text-ink sm:text-[1.7rem]">
                  {VOUCHER_COPY.code}
                </span>
              </div>

              <span
                className={`sticker-border sticker-shadow-xs inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-display text-sm font-bold ${
                  isUnlocked
                    ? 'bg-pine text-paper'
                    : 'bg-cream-deep text-ink-muted'
                }`}
              >
                {isUnlocked ? (
                  <>
                    <LockOpen className="h-4 w-4" strokeWidth={2.5} />
                    {VOUCHER_COPY.unlockedBadge}
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4" strokeWidth={2.5} />
                    {VOUCHER_COPY.lockedBadge}
                  </>
                )}
              </span>
            </div>
          </div>

          {/* Locked overlay card */}
          {!isUnlocked && (
            <div className="absolute inset-0 z-20 flex items-center justify-center p-5">
              <div className="sticker-border sticker-shadow-lg w-full max-w-[390px] rounded-3xl bg-paper p-6 text-center -rotate-1 sm:p-7">
                <div className="sticker-border sticker-shadow-xs mx-auto mb-3.5 flex h-12 w-12 items-center justify-center rounded-2xl bg-xmas-red text-paper">
                  <Lock className="h-6 w-6" strokeWidth={2.4} />
                </div>

                <h3 className="font-display text-2xl font-bold text-ink">
                  {VOUCHER_COPY.lockedTitle}
                </h3>

                <p className="mt-2 text-sm font-semibold text-ink-muted sm:text-base">
                  {VOUCHER_COPY.lockedBodyPrefix}{' '}
                  <strong className="font-extrabold text-xmas-red">
                    {remaining}{' '}
                    {remaining === 1
                      ? VOUCHER_COPY.lockedBodySingular
                      : VOUCHER_COPY.lockedBodyPlural}
                  </strong>{' '}
                  {VOUCHER_COPY.lockedBodyMiddle}
                </p>

                {/* Progress bar */}
                <div
                  role="progressbar"
                  aria-valuenow={eatenCount}
                  aria-valuemin={0}
                  aria-valuemax={total}
                  aria-label="Fries eaten progress"
                  className="mt-5 h-4 w-full overflow-hidden rounded-full border-2 border-ink bg-cream-deep"
                >
                  <div
                    className="h-full rounded-full bg-xmas-red transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <p className="mt-1.5 font-mono text-xs font-bold text-ink-muted">
                  {eatenCount} / {total} eaten
                </p>

                <a
                  href="#bucket"
                  className="sticker-btn mt-5 inline-flex items-center gap-2 rounded-full bg-fry-gold px-6 py-2.5 font-display text-base font-semibold text-ink hover:bg-fry-gold-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-xmas-red focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
                >
                  <ArrowUp className="h-4 w-4" strokeWidth={2.5} />
                  {VOUCHER_COPY.lockedButton}
                </a>
              </div>
            </div>
          )}
        </div>

        <p className="mt-5 text-center text-sm font-semibold text-ink-muted">
          {VOUCHER_COPY.locationNote}
        </p>
      </div>
    </section>
  );
};
