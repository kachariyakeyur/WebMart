"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Eye, X } from "lucide-react";
import {
  workCategories,
  workConcepts,
  type ConceptCategory,
  type WorkConcept,
} from "@/data/work-concepts";
import { cn } from "@/lib/cn";
import { EnquireButton } from "@/components/EnquireButton";
import { ConceptVisual } from "./ConceptVisual";

export function WorkClient() {
  const [category, setCategory] = useState<ConceptCategory>("All");
  const [selectedConcept, setSelectedConcept] = useState<WorkConcept | null>(null);

  useEffect(() => {
    if (!selectedConcept) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedConcept(null);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedConcept]);

  const filtered =
    category === "All"
      ? workConcepts
      : workConcepts.filter((c) => c.category === category);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-7 sm:py-16">
      <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        <div
          role="tablist"
          aria-label="Filter concept designs by category"
          className="flex flex-wrap gap-1.5 sm:gap-2"
        >
          {workCategories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-full px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric",
                  active
                    ? "bg-ink text-lime"
                    : "border border-ink/12 bg-white text-ink hover:bg-cream-soft"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <p className="text-[11px] sm:text-xs font-medium text-muted">
          Showing {filtered.length} concept{filtered.length === 1 ? "" : "s"} •
          Original design previews, not client projects
        </p>
      </div>

      <div className="mt-6 sm:mt-10 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="flex flex-col rounded-2xl sm:rounded-[2rem] border border-ink/10 bg-white p-3.5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_42px_-24px_rgba(16,16,20,0.3)]"
          >
            <div
              className="rounded-xl sm:rounded-2xl p-2.5 sm:p-5"
              style={{ backgroundColor: item.accentBg }}
            >
              <div className="mb-2 sm:mb-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full bg-ink px-2.5 py-0.5 sm:px-3 sm:py-1 text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider text-lime">
                  Concept
                </span>
                <span className="rounded-full bg-white/85 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[9.5px] sm:text-[10px] font-semibold text-ink">
                  {item.category}
                </span>
              </div>
              <ConceptVisual visualKey={item.visualKey} />
            </div>

            <div className="mt-3.5 sm:mt-5 flex flex-1 flex-col justify-between gap-3 sm:gap-4">
              <div>
                <p className="text-[10.5px] sm:text-xs font-semibold uppercase tracking-wider text-electric">
                  {item.buildLevel}
                </p>
                <h2 className="mt-1 sm:mt-1.5 font-display text-lg sm:text-2xl font-bold text-ink">
                  {item.title}
                </h2>
                <p className="mt-1 sm:mt-2 text-xs sm:text-sm leading-snug sm:leading-relaxed text-muted">
                  {item.summary}
                </p>
                <ul className="mt-2.5 sm:mt-4 space-y-1 sm:space-y-1.5">
                  {item.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2 text-xs sm:text-sm text-ink/85"
                    >
                      <Check
                        className="h-4 w-4 shrink-0 text-electric"
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-cream-line pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedConcept(item)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-cream px-4 py-2 text-xs font-semibold text-ink hover:bg-cream-soft cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Inspect details</span>
                </button>
                <EnquireButton
                  enquiry={{
                    title: `${item.title} (Concept)`,
                    category: `${item.category} • ${item.buildLevel}`,
                  }}
                  label="Request similar"
                  variant="primary"
                  size="sm"
                />
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Concept detail modal */}
      <AnimatePresence>
        {selectedConcept && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="concept-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedConcept(null)}
              className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-cream border border-ink/10 p-6 sm:p-7 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex rounded-full bg-ink px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-lime">
                    Concept Design • Sample Preview
                  </span>
                  <h2
                    id="concept-modal-title"
                    className="mt-3 font-display text-2xl font-bold text-ink"
                  >
                    {selectedConcept.title}
                  </h2>
                  <p className="mt-1 text-sm text-muted">
                    {selectedConcept.subtitle} • {selectedConcept.buildLevel}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedConcept(null)}
                  aria-label="Close concept preview"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-white text-ink hover:bg-ink hover:text-cream cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div
                className="mt-5 rounded-2xl p-4 sm:p-5"
                style={{ backgroundColor: selectedConcept.accentBg }}
              >
                <ConceptVisual visualKey={selectedConcept.visualKey} />
              </div>

              <p className="mt-5 text-sm sm:text-base leading-relaxed text-muted">
                {selectedConcept.summary}
              </p>

              <ul className="mt-4 space-y-2">
                {selectedConcept.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-center gap-2 text-sm text-ink"
                  >
                    <Check
                      className="h-4 w-4 shrink-0 text-electric"
                      aria-hidden="true"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-cream-line pt-4">
                <span className="text-xs text-muted">
                  Custom layout built around your brand • Get a free quote
                </span>
                <div onClick={() => setSelectedConcept(null)}>
                  <EnquireButton
                    enquiry={{
                      title: `${selectedConcept.title} (Concept)`,
                      category: `${selectedConcept.category} • ${selectedConcept.buildLevel}`,
                    }}
                    label="Enquire about this"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
