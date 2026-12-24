import React from 'react';
import { RotateCcw, Sparkles, Ticket } from 'lucide-react';
import {
  FRIES,
  GAME_COPY,
  type FryShade,
  type FrySpec,
  type SauceOption,
} from '../data/copy';

export interface FloatingLabel {
  key: string;
  leftPercent: number;
  bottomPx: number;
  text: string;
}

interface BucketSceneProps {
  selectedSauce: SauceOption;
  eatenSet: Set<number>;
  eatingSet: Set<number>;
  eatenCount: number;
  floatingLabels: FloatingLabel[];
  onEatFry: (fry: FrySpec) => void;
  onRefill: () => void;
}

function getFryColorClasses(shade: FryShade): { body: string; highlight: string } {
  switch (shade) {
    case 'pale':
      return { body: 'bg-fry-pale', highlight: 'bg-[#FFF3C4]' };
    case 'gold':
      return { body: 'bg-fry-gold', highlight: 'bg-[#FCD579]' };
    case 'deep':
      return { body: 'bg-fry-deep', highlight: 'bg-[#F0B04E]' };
  }
}

export const BucketScene: React.FC<BucketSceneProps> = ({
  selectedSauce,
  eatenSet,
  eatingSet,
  eatenCount,
  floatingLabels,
  onEatFry,
  onRefill,
}) => {
  const remaining = FRIES.length - eatenCount;
  const isEmpty = remaining === 0;
  const hasSauce = selectedSauce.id !== 'none';

  return (
    <div className="sticker-border sticker-shadow-lg bg-dot-grid-fine flex h-full flex-col justify-between rounded-[2rem] p-5 sm:p-7">
      {/* Stage */}
      <div className="relative mx-auto flex min-h-[390px] w-full max-w-[440px] flex-1 items-end justify-center pt-12 pb-2 sm:min-h-[415px]">
        {/* Decorative tiny sparkle marks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-7 left-6 h-3 w-3 rotate-45 rounded-[2px] border-2 border-ink bg-fry-gold sm:left-10"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-14 right-8 h-3.5 w-3.5 rounded-full border-2 border-ink bg-pine-soft sm:right-12"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-28 left-4 h-2.5 w-2.5 rounded-full bg-xmas-red/80 sm:left-7"
        />

        {/* Ground shadow oval */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1 left-1/2 h-6 w-[250px] -translate-x-1/2 rounded-full bg-ink/14"
        />

        {/* Bucket inner dark rim (behind fries) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[148px] left-1/2 z-[4] h-10 w-[238px] -translate-x-1/2 rounded-[50%] border-2 border-ink bg-[#7B1D17] sm:w-[258px]"
        />

        {/* Twelve individually tappable fries drawn purely in HTML/CSS */}
        {FRIES.map((fry) => {
          const isEaten = eatenSet.has(fry.id);
          const isEating = eatingSet.has(fry.id);
          const colors = getFryColorClasses(fry.shade);

          return (
            <button
              key={fry.id}
              type="button"
              disabled={isEaten || isEating}
              onClick={() => onEatFry(fry)}
              aria-label={`Eat fry ${fry.id}: ${fry.label}${
                hasSauce ? ` with ${selectedSauce.name}` : ''
              }`}
              style={
                {
                  left: `${fry.leftPercent}%`,
                  bottom: `${fry.bottomPx}px`,
                  height: `${fry.heightPx}px`,
                  width: `${fry.widthPx}px`,
                  zIndex: fry.zIndex,
                  '--fry-rotate': `${fry.rotateDeg}deg`,
                  transform: isEating
                    ? undefined
                    : `translateX(-50%) rotate(${fry.rotateDeg}deg)`,
                } as React.CSSProperties
              }
              className={[
                'group absolute origin-bottom rounded-t-[9px] rounded-b-[4px] border-2 border-ink p-0 transition-[transform,opacity] duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-xmas-red/60 focus-visible:ring-offset-2 focus-visible:ring-offset-cream',
                colors.body,
                isEating ? 'animate-fry-crunch pointer-events-none' : '',
                isEaten
                  ? 'invisible pointer-events-none opacity-0'
                  : 'cursor-pointer hover:-translate-y-2.5 active:scale-95',
              ].join(' ')}
            >
              {/* Clean subtle hit area only at the tip so neighbors don't overlap */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -top-1.5 h-6"
              />

              {/* Subtle flat side highlight */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-2 bottom-2 left-1 w-1.5 rounded-full opacity-75 ${colors.highlight}`}
              />

              {/* Tiny salt specks */}
              {fry.saltSpots.map((spot, idx) => (
                <span
                  key={idx}
                  aria-hidden="true"
                  className="pointer-events-none absolute h-[3px] w-[3px] rounded-full bg-paper"
                  style={{ top: spot.top, left: spot.left }}
                />
              ))}

              {/* Selected sauce dab on the tip of the fry */}
              {hasSauce && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-1 -right-[3px] -left-[3px] h-7 rounded-t-[10px] rounded-b-[8px] border-2 transition-colors duration-150"
                  style={{
                    backgroundColor: selectedSauce.dabColor,
                    borderColor: selectedSauce.dabBorder,
                  }}
                >
                  {/* Little drip bead */}
                  <span
                    className="absolute -bottom-2.5 left-1.5 h-3 w-2 rounded-b-full border-x-2 border-b-2"
                    style={{
                      backgroundColor: selectedSauce.dabColor,
                      borderColor: selectedSauce.dabBorder,
                    }}
                  />
                  {/* Second tiny drip */}
                  <span
                    className="absolute -bottom-1.5 right-1 h-2 w-1.5 rounded-b-full border-x-2 border-b-2"
                    style={{
                      backgroundColor: selectedSauce.dabColor,
                      borderColor: selectedSauce.dabBorder,
                    }}
                  />
                  {/* Gloss highlight */}
                  <span
                    className="absolute top-1 left-1.5 h-1.5 w-2 rounded-full opacity-80"
                    style={{ backgroundColor: selectedSauce.dabHighlight }}
                  />
                </span>
              )}
            </button>
          );
        })}

        {/* Floating "+1 fry" popups */}
        {floatingLabels.map((label) => (
          <span
            key={label.key}
            aria-hidden="true"
            className="animate-float-up-fry pointer-events-none absolute z-30 whitespace-nowrap rounded-full border-2 border-ink bg-paper px-3 py-1 font-display text-sm font-bold text-xmas-red sticker-shadow-xs"
            style={{
              left: `${label.leftPercent}%`,
              bottom: `${label.bottomPx}px`,
            }}
          >
            {label.text}
          </span>
        ))}

        {/* Red paper takeaway bucket drawn in pure CSS/HTML */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-1/2 z-20 w-[238px] -translate-x-1/2 sm:w-[258px]"
        >
          {/* Bucket body */}
          <div className="relative h-[146px] w-full">
            {/* Hard ink outline layer behind trapezoid */}
            <div className="bucket-trapezoid absolute inset-0 bg-ink" />
            {/* Striped red inner body */}
            <div className="bucket-trapezoid bucket-stripes absolute inset-[3px]" />

            {/* Subtle pine-green band */}
            <div className="bucket-trapezoid pointer-events-none absolute inset-x-[4px] bottom-[22px] h-3.5 bg-pine/90" />
            <div className="bucket-trapezoid pointer-events-none absolute inset-x-[4px] bottom-[20px] h-[2px] bg-ink" />
            <div className="bucket-trapezoid pointer-events-none absolute inset-x-[4px] bottom-[36px] h-[2px] bg-ink" />

            {/* Cream front crest badge */}
            <div className="absolute top-[42px] left-1/2 flex h-[62px] w-[124px] -translate-x-1/2 flex-col items-center justify-center rounded-full border-2 border-ink bg-paper px-2 text-center sticker-shadow-xs">
              <span className="font-display text-[11px] font-bold tracking-wider text-xmas-red">
                {GAME_COPY.bucketCrestTop}
              </span>
              <span className="my-0.5 h-[2px] w-10 rounded-full bg-fry-gold" />
              <span className="font-display text-[10px] font-bold tracking-widest text-pine">
                {GAME_COPY.bucketCrestBottom}
              </span>
            </div>
          </div>

          {/* Folded white/cream paper collar rim */}
          <div className="absolute -top-4 left-1/2 h-7 w-[104%] -translate-x-1/2 rounded-[50%] border-2 border-ink bg-paper shadow-[0_3px_0_#1F1A17]" />
        </div>

        {/* Empty-bucket celebration overlay */}
        {isEmpty && (
          <div className="absolute inset-x-0 top-3 z-30 mx-auto max-w-[320px] rounded-3xl border-2 border-ink bg-paper p-5 text-center sticker-shadow -rotate-1 animate-voucher-reveal">
            <div className="mx-auto mb-2.5 flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-fry-gold text-ink">
              <Sparkles className="h-5 w-5" strokeWidth={2.4} />
            </div>
            <h3 className="font-display text-xl font-bold text-ink">
              {GAME_COPY.emptyBannerTitle}
            </h3>
            <p className="mt-1.5 text-sm font-semibold text-ink-muted">
              {GAME_COPY.emptyBannerBody}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={onRefill}
                className="sticker-btn inline-flex items-center gap-1.5 rounded-full bg-fry-gold px-4 py-2 font-display text-sm font-bold text-ink hover:bg-fry-gold-hover cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" strokeWidth={2.4} />
                {GAME_COPY.refillCta}
              </button>
              <a
                href="#voucher"
                className="sticker-btn inline-flex items-center gap-1.5 rounded-full bg-xmas-red px-4 py-2 font-display text-sm font-bold text-paper hover:bg-xmas-red-dark"
              >
                <Ticket className="h-4 w-4" strokeWidth={2.4} />
                {GAME_COPY.jumpVoucherCta}
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Status strip below scene */}
      <div className="mt-4 rounded-2xl border-2 border-ink bg-paper px-4 py-3.5 sticker-shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold">
          <span className="font-display text-base text-ink">
            {isEmpty ? (
              <span className="text-pine">{GAME_COPY.allGoneLabel}</span>
            ) : (
              <>
                <span className="text-xmas-red">{remaining}</span>{' '}
                {GAME_COPY.toGoSuffix}
              </>
            )}
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-cream px-3 py-0.5 text-xs font-bold text-ink">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full border border-ink"
              style={{ backgroundColor: selectedSauce.dotColor }}
            />
            {GAME_COPY.currentSaucePrefix} {selectedSauce.name}
          </span>
        </div>

        {/* 12 progress dots filling in red */}
        <div
          aria-label={`${eatenCount} of ${FRIES.length} fries eaten`}
          className="mt-3 flex flex-wrap items-center justify-between gap-1.5"
        >
          {FRIES.map((fry, idx) => {
            const filled = idx < eatenCount;
            return (
              <span
                key={fry.id}
                aria-hidden="true"
                className={`h-3.5 w-3.5 rounded-full border-2 border-ink transition-all duration-200 sm:h-4 sm:w-4 ${
                  filled ? 'scale-110 bg-xmas-red' : 'bg-cream-deep/70'
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
