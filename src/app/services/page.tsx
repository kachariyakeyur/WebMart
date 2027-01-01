import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FinalCta } from "@/components/home/FinalCta";
import { ServicesClient } from "@/components/services/ServicesClient";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Services — Build Levels, Website Types & Features",
  description:
    "Explore all 4 build levels, 16 website types, and 12 extra features from WebMartis. Filter by category and get a free custom quote.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <section className="bg-ink text-cream bg-grid-dark py-9 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/5 px-2.5 py-0.5 sm:px-3.5 sm:py-1 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-lime">
            Services Catalog
          </span>
          <h1 className="mt-3 sm:mt-5 max-w-3xl font-display text-[1.85rem] sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] sm:leading-[1.06]">
            Everything we build,{" "}
            <span className="font-editorial font-normal tracking-normal text-[1.12em] text-lime">
              in plain words.
            </span>
          </h1>
          <p className="mt-3 sm:mt-5 max-w-2xl text-[13px] sm:text-lg leading-snug sm:leading-relaxed text-ink-muted">
            Browse every build level, website type, and add-on feature. No fixed
            prices — click Enquire on anything to send a pre-filled request for
            a free quote.
          </p>
          <div className="mt-5 sm:mt-8">
            <Link
              href="/plan/"
              className="inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-bold text-ink hover:bg-lime-dark transition-colors"
            >
              <span>Build a custom plan step by step</span>
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <div className="bg-cream">
        <ServicesClient />
      </div>

      <FinalCta />
    </>
  );
}
