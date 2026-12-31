"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { buildLevels, type BuildLevel } from "@/data/build-levels";
import { cn } from "@/lib/cn";
import { EnquireButton } from "@/components/EnquireButton";
import { SectionHeader } from "@/components/SectionHeader";

const indentClasses = [
  "lg:ml-0",
  "lg:ml-10 xl:ml-16",
  "lg:ml-20 xl:ml-32",
  "lg:ml-30 xl:ml-48",
];

function getStepCardStyle(accent: BuildLevel["accent"]) {
  switch (accent) {
    case "cream":
      return "bg-white text-ink border-ink/12";
    case "lime":
      return "bg-lime text-ink border-ink/15";
    case "electric":
      return "bg-electric text-white border-electric-dark";
    case "ink":
      return "bg-ink text-cream border-ink-line";
    case "hybrid":
      return "bg-ink text-cream border-lime/60 ring-2 ring-lime/40";
  }
}

export function BuildStaircase() {
  return (
    <section
      id="build-levels"
      className="relative bg-cream py-10 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="4 Build Levels"
            headingStart="Start simple, or"
            headingItalic="scale all the way"
            headingEnd="up"
            description="Every business starts at a different step. Pick only what you need today — and an admin panel can always be added according to your requirements."
          />

          {/* Compact ascending staircase silhouette */}
          <div
            className="hidden sm:flex items-end gap-2 rounded-2xl border border-ink/10 bg-white p-4 shrink-0"
            aria-hidden="true"
          >
            {buildLevels.map((level) => (
              <a
                key={level.id}
                href={`#level-${level.id}`}
                className="group flex flex-col items-center gap-1.5"
              >
                <span
                  className={cn(
                    "w-9 rounded-t-lg transition-transform group-hover:-translate-y-1",
                    level.step === 1 && "h-8 bg-cream-line",
                    level.step === 2 && "h-12 bg-lime",
                    level.step === 3 && "h-18 bg-electric",
                    level.step === 4 && "h-24 bg-gradient-to-t from-electric to-lime"
                  )}
                />
                <span className="text-[10px] font-bold text-muted">
                  0{level.step}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Visual staircase cards */}
        <div className="mt-6 sm:mt-14 space-y-3 sm:space-y-5">
          {buildLevels.map((level, idx) => {
            const isLightCard =
              level.accent === "cream" || level.accent === "lime";
            const isElectric = level.accent === "electric";
            const isDark = level.accent === "ink" || level.accent === "hybrid";

            return (
              <motion.article
                id={`level-${level.id}`}
                key={level.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  "rounded-2xl sm:rounded-3xl border p-4 sm:p-8 shadow-[0_14px_40px_-24px_rgba(16,16,20,0.28)] transition-transform duration-200 hover:-translate-y-0.5 scroll-mt-20 sm:scroll-mt-24",
                  getStepCardStyle(level.accent),
                  indentClasses[idx]
                )}
              >
                <div className="grid grid-cols-1 gap-3.5 sm:gap-6 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-2.5 sm:gap-3">
                      <span
                        className={cn(
                          "inline-flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-xl sm:rounded-2xl font-display text-xs sm:text-sm font-bold shrink-0",
                          level.accent === "cream" && "bg-ink text-lime",
                          level.accent === "lime" && "bg-ink text-lime",
                          isElectric && "bg-lime text-ink",
                          isDark && "bg-lime text-ink"
                        )}
                      >
                        0{level.step}
                      </span>
                      <span
                        className={cn(
                          "text-[10.5px] sm:text-xs font-semibold uppercase tracking-[0.12em]",
                          isLightCard && "text-ink/70",
                          isElectric && "text-white/85",
                          isDark && "text-lime"
                        )}
                      >
                        Step {level.step} of 4
                        {level.step === 4 ? " • Most complete" : ""}
                      </span>
                    </div>

                    <h3 className="mt-2.5 sm:mt-4 font-display text-lg sm:text-3xl font-bold tracking-tight">
                      {level.name}
                    </h3>
                    <p
                      className={cn(
                        "mt-1 sm:mt-2 text-xs sm:text-base leading-snug sm:leading-relaxed",
                        isLightCard && "text-ink/80",
                        isElectric && "text-white/90",
                        isDark && "text-ink-muted"
                      )}
                    >
                      {level.description}
                    </p>
                  </div>

                  <div className="lg:col-span-4">
                    <p
                      className={cn(
                        "text-[10px] sm:text-xs font-semibold uppercase tracking-wider mb-1.5 sm:mb-3",
                        isLightCard && "text-ink/70",
                        isElectric && "text-white/80",
                        isDark && "text-ink-muted"
                      )}
                    >
                      What it includes
                    </p>
                    <ul className="space-y-1 sm:space-y-2">
                      {level.includes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 sm:gap-2.5 text-xs sm:text-sm"
                        >
                          <Check
                            className={cn(
                              "mt-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0",
                              level.accent === "cream" && "text-electric",
                              level.accent === "lime" && "text-ink",
                              isElectric && "text-lime",
                              isDark && "text-lime"
                            )}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-3 flex flex-col gap-2.5 sm:gap-4 lg:items-end lg:text-right">
                    <div
                      className={cn(
                        "rounded-xl sm:rounded-2xl p-2.5 sm:p-3.5 text-left text-[11px] sm:text-xs leading-snug sm:leading-relaxed w-full",
                        level.accent === "cream" && "bg-cream text-ink/85",
                        level.accent === "lime" && "bg-white/65 text-ink",
                        isElectric && "bg-white/14 text-white",
                        isDark && "bg-ink-soft text-cream/90 border border-ink-line"
                      )}
                    >
                      <span className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-[9.5px] sm:text-[10px] opacity-80">
                        <Sparkles className="h-2.5 w-2.5 sm:h-3 sm:w-3" aria-hidden="true" />
                        Example
                      </span>
                      <p className="mt-0.5 sm:mt-1">{level.example}</p>
                    </div>

                    <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-stretch lg:items-end w-full">
                      <EnquireButton
                        enquiry={{
                          title: level.name,
                          category: `Build Level ${level.step} of 4`,
                          buildLevel: level.id,
                        }}
                        label="Enquire"
                        variant={
                          level.accent === "cream"
                            ? "primary"
                            : level.accent === "lime"
                            ? "dark"
                            : "lime"
                        }
                        className="px-4 py-2 text-xs sm:px-5 sm:py-2.5 sm:text-sm sm:w-full lg:w-auto"
                      />
                      <span
                        className={cn(
                          "text-[11px] sm:text-xs font-medium",
                          isLightCard && "text-ink/70",
                          isElectric && "text-white/80",
                          isDark && "text-ink-muted"
                        )}
                      >
                        Get a free quote
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
