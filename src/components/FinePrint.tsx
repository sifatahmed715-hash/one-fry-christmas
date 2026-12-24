import React from 'react';
import { CalendarHeart, ScrollText, Snowflake, TriangleAlert } from 'lucide-react';
import { FINE_PRINT_COPY, type FinePrintItem } from '../data/copy';

function renderFinePrintIcon(icon: FinePrintItem['icon']) {
  switch (icon) {
    case 'scroll':
      return <ScrollText className="h-5 w-5" strokeWidth={2.3} />;
    case 'alert':
      return <TriangleAlert className="h-5 w-5" strokeWidth={2.3} />;
    case 'snowflake':
      return <Snowflake className="h-5 w-5" strokeWidth={2.3} />;
    case 'calendar':
      return <CalendarHeart className="h-5 w-5" strokeWidth={2.3} />;
  }
}

export const FinePrint: React.FC = () => {
  const iconBg = ['bg-fry-gold', 'bg-xmas-red text-paper', 'bg-pine-soft text-pine', 'bg-fry-pale'];

  return (
    <section
      id="fine-print"
      className="relative z-10 mx-auto max-w-[1180px] scroll-mt-24 px-5 py-14 sm:px-8 md:py-20"
    >
      <div className="mb-8 flex flex-col gap-2 sm:mb-10">
        <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink-muted">
          {FINE_PRINT_COPY.eyebrow}
        </span>
        <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
          <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">
            {FINE_PRINT_COPY.title}
          </h2>
          <p className="text-base font-semibold text-ink-muted">
            {FINE_PRINT_COPY.subtitle}
          </p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FINE_PRINT_COPY.items.map((item, idx) => (
          <article
            key={item.title}
            className="sticker-border sticker-shadow flex flex-col rounded-3xl bg-paper p-6 transition-transform duration-150 hover:-translate-y-1"
          >
            <div
              className={`sticker-border sticker-shadow-xs mb-4 flex h-11 w-11 items-center justify-center rounded-xl text-ink ${iconBg[idx]}`}
            >
              {renderFinePrintIcon(item.icon)}
            </div>
            <h3 className="font-display text-lg font-bold text-ink">
              {item.title}
            </h3>
            <p className="mt-2 text-sm font-medium leading-relaxed text-ink-muted">
              {item.body}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};
