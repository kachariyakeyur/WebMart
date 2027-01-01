"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { faqItems } from "@/data/faq";
import { cn } from "@/lib/cn";
import { SectionHeader } from "@/components/SectionHeader";

export function FaqSection() {
  const displayedFaqs = faqItems.slice(0, 4);
  const [openId, setOpenId] = useState<string | null>(
    displayedFaqs[0]?.id ?? null
  );

  return (
    <section id="faq" className="bg-cream py-10 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="FAQ"
          headingStart="Clear answers before"
          headingItalic="you start"
          align="center"
          description="Straightforward notes about quotes, build levels, editing your own site, and how we work together."
        />

        <div className="mt-6 sm:mt-12 space-y-2 sm:space-y-3">
          {displayedFaqs.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;
            return (
              <div
                key={item.id}
                className={cn(
                  "overflow-hidden rounded-2xl sm:rounded-3xl border transition-colors",
                  isOpen
                    ? "border-ink/20 bg-white shadow-[0_12px_30px_-22px_rgba(16,16,20,0.28)]"
                    : "border-ink/10 bg-white/70 hover:bg-white"
                )}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-3 sm:gap-4 px-4 py-3.5 sm:px-6 sm:py-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-electric"
                  >
                    <span className="font-display text-[13.5px] sm:text-lg font-semibold leading-snug text-ink">
                      {item.question}
                    </span>
                    <span
                      className={cn(
                        "flex h-7 w-7 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-200",
                        isOpen
                          ? "rotate-45 border-ink bg-ink text-lime"
                          : "border-ink/15 bg-cream text-ink"
                      )}
                      aria-hidden="true"
                    >
                      <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="px-4 pb-4 sm:px-6 sm:pb-6 text-xs sm:text-base leading-relaxed text-muted">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
