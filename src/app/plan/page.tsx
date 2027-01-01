import React from "react";
import { PlanBuilder } from "@/components/plan/PlanBuilder";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Plan Your Website — Interactive Quote Builder",
  description:
    "Select your business type, website type, build level, and features. Send a pre-filled summary to WebMartis on WhatsApp or Email. Nothing is stored.",
  path: "/plan/",
});

export default function PlanPage() {
  return (
    <>
      <section className="bg-ink text-cream bg-grid-dark py-8 sm:py-18 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/5 px-2.5 py-0.5 sm:px-3.5 sm:py-1 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-lime">
            5-Step Planner • Nothing Stored
          </span>
          <h1 className="mt-3 sm:mt-5 max-w-3xl font-display text-[1.85rem] sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] sm:leading-[1.06]">
            Plan your website{" "}
            <span className="font-editorial font-normal tracking-normal text-[1.12em] text-lime">
              in one minute.
            </span>
          </h1>
          <p className="mt-2.5 sm:mt-4 max-w-2xl text-[13px] sm:text-lg leading-snug sm:leading-relaxed text-ink-muted">
            Pick what fits your business below and watch the live summary update.
            When you&apos;re done, send it straight to WhatsApp or email for a
            free custom quote.
          </p>
        </div>
      </section>

      <div className="bg-cream min-h-[70vh]">
        <PlanBuilder />
      </div>
    </>
  );
}
