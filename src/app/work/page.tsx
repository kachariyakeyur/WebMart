import React from "react";
import { FinalCta } from "@/components/home/FinalCta";
import { WorkClient } from "@/components/work/WorkClient";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Concept Work — Sample Interface Designs",
  description:
    "Browse original website and admin dashboard concept designs from WebMartis across shops, restaurants, clinics, coaching, real estate, and more.",
  path: "/work/",
});

export default function WorkPage() {
  return (
    <>
      <section className="bg-ink text-cream bg-grid-dark py-9 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/5 px-2.5 py-0.5 sm:px-3.5 sm:py-1 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-lime">
            Original Concept Designs
          </span>
          <h1 className="mt-3 sm:mt-5 max-w-3xl font-display text-[1.85rem] sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] sm:leading-[1.06]">
            See what we{" "}
            <span className="font-editorial font-normal tracking-normal text-[1.12em] text-lime">
              can imagine
            </span>{" "}
            for you.
          </h1>
          <p className="mt-3 sm:mt-5 max-w-2xl text-[13px] sm:text-lg leading-snug sm:leading-relaxed text-ink-muted">
            Every card below is clearly labelled{" "}
            <strong className="text-cream">Concept</strong> — built in code as a
            sample interface to help you picture the right direction for your
            own business.
          </p>
        </div>
      </section>

      <div className="bg-cream">
        <WorkClient />
      </div>

      <FinalCta />
    </>
  );
}
