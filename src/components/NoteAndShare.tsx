import React, { useState } from 'react';
import { Check, Copy, Heart, Link2 } from 'lucide-react';
import { NOTE_COPY, SHARE_COPY } from '../data/copy';

export const NoteAndShare: React.FC = () => {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const shareUrl =
    typeof window !== 'undefined' ? window.location.href : 'https://one-fry-christmas.local/';

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        setCopyState('copied');
        window.setTimeout(() => setCopyState('idle'), 3600);
        return;
      }
      throw new Error('Clipboard API unavailable');
    } catch {
      try {
        const textArea = document.createElement('textarea');
        textArea.value = shareUrl;
        textArea.setAttribute('readonly', '');
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(textArea);
        if (ok) {
          setCopyState('copied');
          window.setTimeout(() => setCopyState('idle'), 3600);
          return;
        }
      } catch {
        // Fall through to manual fallback message
      }
      setCopyState('failed');
    }
  };

  return (
    <section className="relative z-10 mx-auto max-w-[1180px] px-5 py-12 sm:px-8 md:py-16">
      <div className="grid gap-7 lg:grid-cols-12">
        {/* Left: Handwritten-feeling Christmas note */}
        <article className="relative sticker-border sticker-shadow rounded-[2rem] bg-paper p-7 sm:p-9 lg:col-span-7 -rotate-[0.4deg]">
          <span className="sticker-border sticker-shadow-xs absolute -top-3.5 right-6 rotate-3 rounded-full bg-fry-gold px-4 py-1 font-display text-xs font-bold uppercase tracking-wide text-ink sm:text-sm">
            {NOTE_COPY.badge}
          </span>

          <p className="font-display text-2xl font-bold text-xmas-red">
            {NOTE_COPY.salutation}
          </p>

          <div className="mt-4 space-y-4 text-base font-medium italic leading-relaxed text-ink sm:text-lg">
            {NOTE_COPY.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-7 flex items-center gap-2.5 border-t-2 border-dashed border-ink/25 pt-5">
            <span className="sticker-border flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-xmas-red text-paper">
              <Heart className="h-4 w-4 fill-current" strokeWidth={2.2} />
            </span>
            <div>
              <span className="block text-xs font-semibold text-ink-muted">
                {NOTE_COPY.signOff}
              </span>
              <span className="block font-display text-xl font-bold text-ink">
                {NOTE_COPY.signature}
              </span>
            </div>
          </div>
        </article>

        {/* Right: Send it back / Share card */}
        <aside className="sticker-border sticker-shadow flex flex-col justify-between rounded-[2rem] bg-pine-soft p-7 sm:p-9 lg:col-span-5 rotate-[0.4deg]">
          <div>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="sticker-border sticker-shadow-xs flex h-10 w-10 items-center justify-center rounded-xl bg-paper text-pine">
                <Link2 className="h-5 w-5" strokeWidth={2.4} />
              </span>
              <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-pine">
                {SHARE_COPY.eyebrow}
              </span>
            </div>

            <h3 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              {SHARE_COPY.title}
            </h3>

            <p className="mt-3 text-sm font-semibold leading-relaxed text-ink-muted sm:text-base">
              {SHARE_COPY.body}
            </p>

            {/* Current URL dashed box */}
            <div className="mt-5 rounded-2xl border-2 border-dashed border-ink bg-paper px-4 py-3">
              <code className="block truncate font-mono text-xs font-semibold text-ink sm:text-[13px]">
                {shareUrl}
              </code>
            </div>
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={handleCopy}
              className={`sticker-btn inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 font-display text-base font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-xmas-red focus-visible:ring-offset-2 focus-visible:ring-offset-pine-soft ${
                copyState === 'copied'
                  ? 'bg-pine text-paper'
                  : 'bg-fry-gold text-ink hover:bg-fry-gold-hover'
              }`}
            >
              {copyState === 'copied' ? (
                <>
                  <Check className="h-5 w-5" strokeWidth={2.8} />
                  {SHARE_COPY.buttonCopied}
                </>
              ) : (
                <>
                  <Copy className="h-5 w-5" strokeWidth={2.4} />
                  {SHARE_COPY.buttonCopy}
                </>
              )}
            </button>

            <p
              aria-live="polite"
              className={`mt-3 min-h-[1.25rem] text-center text-xs font-bold sm:text-sm ${
                copyState === 'failed' ? 'text-xmas-red' : 'text-pine'
              }`}
            >
              {copyState === 'copied'
                ? SHARE_COPY.copiedConfirmation
                : copyState === 'failed'
                  ? SHARE_COPY.fallbackConfirmation
                  : ''}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
};
