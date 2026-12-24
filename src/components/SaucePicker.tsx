import React from 'react';
import { Check, NotebookPen, RotateCcw } from 'lucide-react';
import {
  GAME_COPY,
  SAUCES,
  type SauceId,
  type SauceOption,
} from '../data/copy';
import { SauceIcon } from './SauceIcon';

export interface EatenRecord {
  fryId: number;
  sauce: SauceOption;
  note: string;
}

interface SaucePickerProps {
  selectedSauceId: SauceId;
  onSelectSauce: (sauceId: SauceId) => void;
  eatenRecords: EatenRecord[];
  isEmpty: boolean;
  onRefill: () => void;
}

export const SaucePicker: React.FC<SaucePickerProps> = ({
  selectedSauceId,
  onSelectSauce,
  eatenRecords,
  isEmpty,
  onRefill,
}) => {
  const recentFour = [...eatenRecords].reverse().slice(0, 4);

  return (
    <div className="flex flex-col gap-6">
      {/* Pick your dip panel */}
      <div className="sticker-border sticker-shadow rounded-[2rem] bg-paper p-5 sm:p-6">
        <div className="mb-4">
          <h3 className="font-display text-2xl font-bold text-ink">
            {GAME_COPY.pickerTitle}
          </h3>
          <p className="mt-1 text-sm font-semibold text-ink-muted">
            {GAME_COPY.pickerSubtitle}
          </p>
        </div>

        <div
          role="radiogroup"
          aria-label={GAME_COPY.pickerTitle}
          className="flex flex-col gap-2.5"
        >
          {SAUCES.map((sauce) => {
            const active = sauce.id === selectedSauceId;
            return (
              <button
                key={sauce.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onSelectSauce(sauce.id)}
                className={[
                  'group flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border-2 px-3.5 py-3 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-xmas-red focus-visible:ring-offset-2 focus-visible:ring-offset-paper',
                  active
                    ? 'border-ink bg-fry-pale/70 shadow-[3px_3px_0_#1F1A17] -translate-x-0.5 -translate-y-0.5'
                    : 'border-ink/25 bg-cream/65 hover:border-ink hover:bg-cream',
                ].join(' ')}
              >
                <div className="flex min-w-0 items-start gap-3">
                  <div className="mt-0.5 flex shrink-0 items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-4 w-4 rounded-full border-2 border-ink"
                      style={{ backgroundColor: sauce.dotColor }}
                    />
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-lg border-2 border-ink ${
                        active ? 'bg-paper text-ink' : 'bg-paper/80 text-ink-muted'
                      }`}
                    >
                      <SauceIcon icon={sauce.icon} className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <div className="min-w-0">
                    <span className="block font-display text-base font-bold leading-tight text-ink">
                      {sauce.name}
                    </span>
                    <span className="mt-0.5 block text-xs font-semibold leading-snug text-ink-muted sm:text-[13px]">
                      {sauce.joke}
                    </span>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                    active
                      ? 'border-ink bg-pine text-paper'
                      : 'border-ink/25 bg-transparent text-transparent'
                  }`}
                >
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tasting notes panel */}
      <div className="sticker-border sticker-shadow rounded-[2rem] bg-paper p-5 sm:p-6">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <NotebookPen className="h-5 w-5 text-xmas-red" strokeWidth={2.3} />
              <h3 className="font-display text-xl font-bold text-ink">
                {GAME_COPY.tastingTitle}
              </h3>
            </div>
            <p className="mt-1 text-xs font-semibold text-ink-muted sm:text-sm">
              {GAME_COPY.tastingSubtitle}
            </p>
          </div>

          {isEmpty && (
            <button
              type="button"
              onClick={onRefill}
              className="sticker-btn inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-fry-gold px-3.5 py-1.5 font-display text-xs font-bold text-ink hover:bg-fry-gold-hover"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={2.5} />
              {GAME_COPY.refillCta}
            </button>
          )}
        </div>

        {recentFour.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-ink/35 bg-cream/60 px-4 py-5 text-center text-sm font-semibold text-ink-muted">
            {GAME_COPY.tastingEmpty}
          </div>
        ) : (
          <ul className="space-y-2.5" aria-live="polite">
            {recentFour.map((record) => (
              <li
                key={record.fryId}
                className="flex items-center gap-3 rounded-2xl border-2 border-ink bg-cream px-3.5 py-2.5 sticker-shadow-xs"
              >
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border-2 border-ink text-ink"
                  style={{ backgroundColor: record.sauce.dotColor }}
                >
                  <SauceIcon
                    icon={record.sauce.icon}
                    className={`h-4 w-4 ${
                      record.sauce.id === 'ketchup' || record.sauce.id === 'chilli'
                        ? 'text-paper'
                        : 'text-ink'
                    }`}
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold leading-snug text-ink">
                    “{record.note}”
                  </p>
                  <p className="text-xs font-semibold text-ink-muted">
                    Fry #{record.fryId} · {record.sauce.shortName}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
