import React from "react";
import { businessesServed } from "@/data/businesses";

export function BusinessMarquee() {
  const rowA = businessesServed.slice(0, 8);
  const rowB = businessesServed.slice(8);

  return (
    <section
      aria-label="Businesses we build websites for"
      className="relative overflow-hidden bg-ink py-4 sm:py-10 text-cream border-y border-ink-line"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-2.5 sm:mb-5 flex flex-col gap-0.5 sm:gap-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-lime">
          Built for every kind of business
        </p>
        <p className="hidden sm:block text-xs text-ink-muted">
          Hover to pause • Custom requests always welcome
        </p>
      </div>

      <div className="marquee-wrapper space-y-1.5 sm:space-y-3 overflow-hidden">
        {/* Row 1 */}
        <div className="animate-marquee gap-1.5 sm:gap-3">
          {[...rowA, ...rowA].map((biz, idx) => (
            <div
              key={`a-${biz.id}-${idx}`}
              aria-hidden={idx >= rowA.length}
              className="mx-1 sm:mx-1.5 inline-flex shrink-0 items-center gap-1.5 sm:gap-3 rounded-full border border-cream/15 bg-ink-soft px-3 py-1 sm:px-5 sm:py-2.5"
            >
              <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-lime" aria-hidden="true" />
              <span className="font-display text-[11px] sm:text-base font-semibold whitespace-nowrap text-cream">
                {biz.name}
              </span>
              <span className="hidden sm:inline text-xs text-ink-muted whitespace-nowrap">
                {biz.idea}
              </span>
            </div>
          ))}
        </div>

        {/* Row 2 */}
        <div className="animate-marquee-reverse gap-1.5 sm:gap-3">
          {[...rowB, ...rowB].map((biz, idx) => (
            <div
              key={`b-${biz.id}-${idx}`}
              aria-hidden={idx >= rowB.length}
              className="mx-1 sm:mx-1.5 inline-flex shrink-0 items-center gap-1.5 sm:gap-3 rounded-full border border-cream/15 bg-ink-soft px-3 py-1 sm:px-5 sm:py-2.5"
            >
              <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-electric" aria-hidden="true" />
              <span className="font-display text-[11px] sm:text-base font-semibold whitespace-nowrap text-cream">
                {biz.name}
              </span>
              <span className="hidden sm:inline text-xs text-ink-muted whitespace-nowrap">
                {biz.idea}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
