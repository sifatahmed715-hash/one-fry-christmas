import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import {
  GAME_COPY,
  type FrySpec,
  type SauceId,
  type SauceOption,
} from '../data/copy';
import { BucketScene, type FloatingLabel } from './BucketScene';
import { SaucePicker, type EatenRecord } from './SaucePicker';

export type AudioStatus = 'ready' | 'blocked' | 'unsupported';

interface BucketGameProps {
  selectedSauce: SauceOption;
  selectedSauceId: SauceId;
  onSelectSauce: (sauceId: SauceId) => void;
  eatenRecords: EatenRecord[];
  eatenSet: Set<number>;
  eatingSet: Set<number>;
  floatingLabels: FloatingLabel[];
  onEatFry: (fry: FrySpec) => void;
  onRefill: () => void;
  isMuted: boolean;
  audioStatus: AudioStatus;
  onToggleMute: () => void;
}

export const BucketGame: React.FC<BucketGameProps> = ({
  selectedSauce,
  selectedSauceId,
  onSelectSauce,
  eatenRecords,
  eatenSet,
  eatingSet,
  floatingLabels,
  onEatFry,
  onRefill,
  isMuted,
  audioStatus,
  onToggleMute,
}) => {
  const isAudioUnavailable = audioStatus !== 'ready';
  const showMuted = isMuted || isAudioUnavailable;

  let soundLabel = GAME_COPY.soundOnLabel;
  if (audioStatus === 'unsupported') {
    soundLabel = GAME_COPY.soundUnsupportedLabel;
  } else if (audioStatus === 'blocked') {
    soundLabel = GAME_COPY.soundBlockedLabel;
  } else if (isMuted) {
    soundLabel = GAME_COPY.soundOffLabel;
  }

  return (
    <section
      id="bucket"
      className="relative z-10 mx-auto max-w-[1180px] scroll-mt-24 px-5 py-14 sm:px-8 md:py-20"
    >
      {/* Section header with round mute/unmute button */}
      <div className="mb-8 flex flex-col justify-between gap-4 md:mb-10 md:flex-row md:items-end">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-xmas-red">
            {GAME_COPY.eyebrow}
          </span>
          <h2 className="mt-1.5 font-display text-3xl font-bold text-ink sm:text-4xl lg:text-[2.75rem]">
            {GAME_COPY.title}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span
            aria-live="polite"
            className="rounded-full border-2 border-ink bg-paper px-3.5 py-1 text-xs font-bold text-ink sticker-shadow-xs"
          >
            {soundLabel}
          </span>
          <button
            type="button"
            onClick={onToggleMute}
            aria-pressed={showMuted}
            aria-label={showMuted ? 'Unmute crunch sound' : 'Mute crunch sound'}
            title={showMuted ? 'Unmute crunch sound' : 'Mute crunch sound'}
            className={`sticker-btn flex h-12 w-12 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-xmas-red focus-visible:ring-offset-2 focus-visible:ring-offset-cream ${
              showMuted
                ? 'bg-paper text-ink-muted hover:bg-cream-deep'
                : 'bg-fry-gold text-ink hover:bg-fry-gold-hover'
            }`}
          >
            {showMuted ? (
              <VolumeX className="h-5 w-5" strokeWidth={2.4} />
            ) : (
              <Volume2 className="h-5 w-5" strokeWidth={2.4} />
            )}
          </button>
        </div>
      </div>

      {/* Two-column layout */}
      <div className="grid items-stretch gap-7 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <BucketScene
            selectedSauce={selectedSauce}
            eatenSet={eatenSet}
            eatingSet={eatingSet}
            eatenCount={eatenRecords.length}
            floatingLabels={floatingLabels}
            onEatFry={onEatFry}
            onRefill={onRefill}
          />
        </div>

        <div className="lg:col-span-6">
          <SaucePicker
            selectedSauceId={selectedSauceId}
            onSelectSauce={onSelectSauce}
            eatenRecords={eatenRecords}
            isEmpty={eatenRecords.length === 12}
            onRefill={onRefill}
          />
        </div>
      </div>

      {/* Dashed reminder that sound is optional */}
      <p className="mt-7 rounded-2xl border-2 border-dashed border-ink/40 bg-paper/75 px-5 py-3 text-center text-sm font-semibold text-ink-muted">
        {GAME_COPY.soundHint}
      </p>
    </section>
  );
};
