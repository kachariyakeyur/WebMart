"use client";

import React from "react";
import { motion } from "framer-motion";
import { processSteps } from "@/data/process";
import { SectionHeader } from "@/components/SectionHeader";

export function ProcessSteps() {
  return (
    <section
      id="how-it-works"
      className="bg-cream pt-10 pb-8 sm:pt-16 sm:pb-12 lg:pt-20 lg:pb-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="How It Works"
          headingStart="Five clear steps from"
          headingItalic="idea to launch"
          align="center"
          description="No confusing jargon or surprise detours. You always know what happens next."
        />

        {/* Desktop horizontal circle flow with sweeping gradient half-rounded arcs */}
        <div className="relative mx-auto mt-6 hidden max-w-5xl lg:block py-10">
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 240"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="proc-arc-top" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3B46F1" />
                <stop offset="100%" stopColor="#101014" />
              </linearGradient>
              <linearGradient id="proc-arc-bottom" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#101014" />
                <stop offset="100%" stopColor="#3B46F1" />
              </linearGradient>
              <marker
                id="proc-arrow-top"
                markerWidth="9"
                markerHeight="9"
                refX="6"
                refY="4.5"
                orient="auto"
              >
                <path d="M 1 1 L 7.5 4.5 L 1 8 Z" fill="#101014" />
              </marker>
              <marker
                id="proc-arrow-bottom"
                markerWidth="9"
                markerHeight="9"
                refX="6"
                refY="4.5"
                orient="auto"
              >
                <path d="M 1 1 L 7.5 4.5 L 1 8 Z" fill="#3B46F1" />
              </marker>
            </defs>

            {/* 01 -> 02 (over top) */}
            <path
              d="M 134 44 Q 200 -4 264 42"
              stroke="url(#proc-arc-top)"
              strokeWidth="2.5"
              strokeLinecap="round"
              markerEnd="url(#proc-arrow-top)"
            />
            <circle cx="134" cy="44" r="3.5" fill="#C8F04B" stroke="#101014" strokeWidth="1.5" />

            {/* 02 -> 03 (under bottom) */}
            <path
              d="M 334 196 Q 400 244 464 198"
              stroke="url(#proc-arc-bottom)"
              strokeWidth="2.5"
              strokeLinecap="round"
              markerEnd="url(#proc-arrow-bottom)"
            />
            <circle cx="334" cy="196" r="3.5" fill="#C8F04B" stroke="#101014" strokeWidth="1.5" />

            {/* 03 -> 04 (over top) */}
            <path
              d="M 534 44 Q 600 -4 664 42"
              stroke="url(#proc-arc-top)"
              strokeWidth="2.5"
              strokeLinecap="round"
              markerEnd="url(#proc-arrow-top)"
            />
            <circle cx="534" cy="44" r="3.5" fill="#C8F04B" stroke="#101014" strokeWidth="1.5" />

            {/* 04 -> 05 (under bottom) */}
            <path
              d="M 734 196 Q 800 244 864 198"
              stroke="url(#proc-arc-bottom)"
              strokeWidth="2.5"
              strokeLinecap="round"
              markerEnd="url(#proc-arrow-bottom)"
            />
            <circle cx="734" cy="196" r="3.5" fill="#C8F04B" stroke="#101014" strokeWidth="1.5" />
          </svg>

          <div className="relative z-10 grid grid-cols-5 items-center">
            {processSteps.map((step, idx) => (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, scale: 0.9, y: 12 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col items-center text-center"
              >
                <div className="relative flex h-40 w-40 flex-col items-center justify-center rounded-full border-2 border-ink/12 bg-white px-4 shadow-[0_14px_34px_-20px_rgba(16,16,20,0.28)] transition-transform duration-200 hover:-translate-y-1 hover:border-electric">
                  <span className="absolute -top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink font-display text-xs font-bold text-lime shadow-sm">
                    {step.number}
                  </span>
                  <h3 className="font-display text-lg font-bold text-ink leading-tight">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[11px] leading-snug text-electric font-semibold">
                    {step.outcome}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Mobile & tablet vertical circle flow with sweeping outside left/right arcs */}
        <div className="relative mx-auto mt-8 w-[260px] lg:hidden">
          <svg
            aria-hidden="true"
            viewBox="0 0 260 656"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="proc-m-arc-r" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#3B46F1" />
                <stop offset="100%" stopColor="#101014" />
              </linearGradient>
              <linearGradient id="proc-m-arc-l" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#101014" />
                <stop offset="100%" stopColor="#3B46F1" />
              </linearGradient>
              <marker
                id="proc-m-arrow-r"
                markerWidth="9"
                markerHeight="9"
                refX="6"
                refY="4.5"
                orient="auto"
              >
                <path d="M 1 1 L 7.5 4.5 L 1 8 Z" fill="#101014" />
              </marker>
              <marker
                id="proc-m-arrow-l"
                markerWidth="9"
                markerHeight="9"
                refX="6"
                refY="4.5"
                orient="auto"
              >
                <path d="M 1 1 L 7.5 4.5 L 1 8 Z" fill="#3B46F1" />
              </marker>
            </defs>

            {/* 01 -> 02 (right side) */}
            <path
              d="M 186 56 C 248 56, 248 192, 190 192"
              stroke="url(#proc-m-arc-r)"
              strokeWidth="2.5"
              strokeLinecap="round"
              markerEnd="url(#proc-m-arrow-r)"
            />
            <circle cx="186" cy="56" r="3.5" fill="#C8F04B" stroke="#101014" strokeWidth="1.5" />

            {/* 02 -> 03 (left side) */}
            <path
              d="M 74 192 C 12 192, 12 328, 70 328"
              stroke="url(#proc-m-arc-l)"
              strokeWidth="2.5"
              strokeLinecap="round"
              markerEnd="url(#proc-m-arrow-l)"
            />
            <circle cx="74" cy="192" r="3.5" fill="#C8F04B" stroke="#101014" strokeWidth="1.5" />

            {/* 03 -> 04 (right side) */}
            <path
              d="M 186 328 C 248 328, 248 464, 190 464"
              stroke="url(#proc-m-arc-r)"
              strokeWidth="2.5"
              strokeLinecap="round"
              markerEnd="url(#proc-m-arrow-r)"
            />
            <circle cx="186" cy="328" r="3.5" fill="#C8F04B" stroke="#101014" strokeWidth="1.5" />

            {/* 04 -> 05 (left side) */}
            <path
              d="M 74 464 C 12 464, 12 600, 70 600"
              stroke="url(#proc-m-arc-l)"
              strokeWidth="2.5"
              strokeLinecap="round"
              markerEnd="url(#proc-m-arrow-l)"
            />
            <circle cx="74" cy="464" r="3.5" fill="#C8F04B" stroke="#101014" strokeWidth="1.5" />
          </svg>

          <div className="relative z-10 flex flex-col items-center gap-6">
            {processSteps.map((step, idx) => (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.36,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col items-center text-center"
              >
                <div className="relative flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-ink/12 bg-white px-3 shadow-[0_10px_24px_-16px_rgba(16,16,20,0.28)]">
                  <span className="absolute -top-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-ink font-display text-[11px] font-bold text-lime">
                    {step.number}
                  </span>
                  <h3 className="font-display text-sm font-bold text-ink leading-tight">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-[9.5px] leading-tight text-electric font-semibold">
                    {step.outcome}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
