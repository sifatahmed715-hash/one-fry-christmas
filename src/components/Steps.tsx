import React from 'react';
import { Droplet, Hand, Ticket } from 'lucide-react';
import { STEPS_COPY, type StepItem } from '../data/copy';

function renderStepIcon(icon: StepItem['icon']) {
  switch (icon) {
    case 'droplet':
      return <Droplet className="h-6 w-6" strokeWidth={2.3} />;
    case 'hand':
      return <Hand className="h-6 w-6" strokeWidth={2.3} />;
    case 'ticket':
      return <Ticket className="h-6 w-6" strokeWidth={2.3} />;
  }
}

export const Steps: React.FC = () => {
  const tilts = ['-rotate-[0.6deg]', 'rotate-[0.5deg]', '-rotate-[0.4deg]'];

  return (
    <section className="relative z-10 mx-auto max-w-[1180px] px-5 py-12 sm:px-8 md:py-16">
      <div className="mb-8 flex flex-col gap-2 sm:mb-10">
        <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-pine">
          {STEPS_COPY.eyebrow}
        </span>
        <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
          <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">
            {STEPS_COPY.title}
          </h2>
          <p className="text-base font-semibold text-ink-muted">
            {STEPS_COPY.subtitle}
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {STEPS_COPY.items.map((step, index) => (
          <article
            key={step.numeral}
            className={`relative sticker-border sticker-shadow overflow-hidden rounded-3xl bg-paper p-6 transition-transform duration-150 hover:-translate-y-1 ${tilts[index]}`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 right-4 select-none font-display text-7xl font-bold leading-none text-cream-deep"
            >
              {step.numeral}
            </span>

            <div className="relative z-10">
              <div className="sticker-border sticker-shadow-xs mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-fry-gold text-ink">
                {renderStepIcon(step.icon)}
              </div>

              <h3 className="font-display text-xl font-bold text-ink">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm font-medium leading-relaxed text-ink-muted sm:text-[15px]">
                {step.body}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
