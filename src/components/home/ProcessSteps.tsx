"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { processSteps } from "@/data/process";
import { SectionHeader } from "@/components/SectionHeader";

export function ProcessSteps() {
  return (
    <section id="how-it-works" className="bg-cream py-10 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="How It Works"
          headingStart="Five clear steps from"
          headingItalic="idea to launch"
          description="No confusing jargon or surprise detours. You always know what happens next."
        />

        <div className="mt-6 sm:mt-12 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-5">
          {processSteps.map((step, idx) => (
            <motion.article
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.48,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative flex flex-col justify-between rounded-2xl sm:rounded-3xl border border-ink/10 bg-white p-4 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-electric/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-xl sm:rounded-2xl bg-ink font-display text-xs sm:text-sm font-bold text-lime">
                    {step.number}
                  </span>
                  {idx < processSteps.length - 1 && (
                    <ArrowRight
                      className="hidden lg:block h-4 w-4 text-muted/60"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <h3 className="mt-3 sm:mt-5 font-display text-base sm:text-xl font-bold text-ink">
                  {step.title}
                </h3>
                <p className="mt-1 sm:mt-2 text-xs sm:text-sm leading-snug sm:leading-relaxed text-muted">
                  {step.summary}
                </p>
              </div>
              <div className="mt-3 sm:mt-6 pt-2 sm:pt-3 border-t border-cream-line">
                <span className="text-[11px] sm:text-xs font-semibold text-electric">
                  {step.outcome}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
