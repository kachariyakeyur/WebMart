import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { workConcepts } from "@/data/work-concepts";
import { EnquireButton } from "@/components/EnquireButton";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { ConceptVisual } from "@/components/work/ConceptVisual";

export function WorkPreview() {
  const featured = workConcepts.filter((c) => c.featured);

  return (
    <section className="bg-cream-soft py-10 sm:py-24 lg:py-28 border-y border-cream-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3.5 sm:gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Sample Work"
            headingStart="Interface concepts to"
            headingItalic="spark your layout"
            description="These are original concept designs created to show what your website or dashboard could look like — every card is clearly labelled Concept."
          />
          <Link
            href="/work/"
            className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 bg-white px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-cream shrink-0 self-start sm:self-auto"
          >
            <span>View all concepts</span>
            <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 sm:mt-12 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
          {featured.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 0.05}
              className="group flex flex-col rounded-2xl sm:rounded-[2rem] border border-ink/10 bg-white p-3.5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(16,16,20,0.3)]"
            >
              <div
                className="relative rounded-xl sm:rounded-2xl p-2.5 sm:p-5"
                style={{ backgroundColor: item.accentBg }}
              >
                <span className="mb-2 sm:mb-3 inline-flex items-center rounded-full bg-ink px-2.5 py-0.5 sm:px-3 sm:py-1 text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider text-lime">
                  Concept
                </span>
                <ConceptVisual visualKey={item.visualKey} />
              </div>

              <div className="mt-3.5 sm:mt-5 flex flex-1 flex-col justify-between gap-3 sm:gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-medium text-muted">
                    <span>{item.category}</span>
                    <span aria-hidden="true">•</span>
                    <span>{item.buildLevel}</span>
                  </div>
                  <h3 className="mt-1 sm:mt-2 font-display text-lg sm:text-2xl font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 sm:mt-2 text-xs sm:text-sm leading-snug sm:leading-relaxed text-muted">
                    {item.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 border-t border-cream-line pt-3 sm:pt-4">
                  <span className="text-[11px] sm:text-xs font-semibold text-ink/75">
                    Custom quote for your requirements
                  </span>
                  <EnquireButton
                    enquiry={{
                      title: `${item.title} (Concept)`,
                      category: `${item.category} • ${item.buildLevel}`,
                    }}
                    label="Enquire"
                    variant="primary"
                    size="sm"
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
