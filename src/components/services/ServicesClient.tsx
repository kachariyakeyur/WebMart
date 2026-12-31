"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Search, X } from "lucide-react";
import { buildLevels } from "@/data/build-levels";
import { extraFeatures } from "@/data/features";
import { websiteTypes } from "@/data/website-types";
import { cn } from "@/lib/cn";
import { EnquireButton } from "@/components/EnquireButton";
import { DynamicIcon } from "@/components/IconResolver";

type FilterCategory = "All" | "Build Levels" | "Website Types" | "Extra Features";

const categories: FilterCategory[] = [
  "All",
  "Build Levels",
  "Website Types",
  "Extra Features",
];

export function ServicesClient() {
  const [category, setCategory] = useState<FilterCategory>("All");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();

  const filteredLevels = useMemo(() => {
    if (category !== "All" && category !== "Build Levels") return [];
    if (!q) return buildLevels;
    return buildLevels.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.description.toLowerCase().includes(q) ||
        l.tagline.toLowerCase().includes(q) ||
        l.example.toLowerCase().includes(q) ||
        l.includes.some((i) => i.toLowerCase().includes(q))
    );
  }, [category, q]);

  const filteredTypes = useMemo(() => {
    if (category !== "All" && category !== "Website Types") return [];
    if (!q) return websiteTypes;
    return websiteTypes.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );
  }, [category, q]);

  const filteredFeatures = useMemo(() => {
    if (category !== "All" && category !== "Extra Features") return [];
    if (!q) return extraFeatures;
    return extraFeatures.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.description.toLowerCase().includes(q) ||
        f.group.toLowerCase().includes(q)
    );
  }, [category, q]);

  const totalShown =
    filteredLevels.length + filteredTypes.length + filteredFeatures.length;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-7 sm:py-16">
      {/* Filter bar */}
      <div className="flex flex-col gap-3 sm:gap-4 rounded-2xl sm:rounded-3xl border border-ink/10 bg-white p-3 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Filter services by category"
          className="flex flex-wrap gap-1.5 sm:gap-2"
        >
          {categories.map((cat) => {
            const active = category === cat;
            const count =
              cat === "All"
                ? buildLevels.length + websiteTypes.length + extraFeatures.length
                : cat === "Build Levels"
                ? buildLevels.length
                : cat === "Website Types"
                ? websiteTypes.length
                : extraFeatures.length;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={cn(
                  "inline-flex items-center gap-1.5 sm:gap-2 rounded-full px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric",
                  active
                    ? "bg-ink text-lime"
                    : "bg-cream text-ink hover:bg-cream-soft"
                )}
              >
                <span>{cat}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 sm:px-2 text-[10px] sm:text-[11px]",
                    active ? "bg-lime text-ink" : "bg-white text-muted"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <label htmlFor="services-search" className="sr-only">
            Search services, website types, or features
          </label>
          <input
            id="services-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search e.g. booking, WhatsApp, shop..."
            className="w-full rounded-full border border-ink/15 bg-cream/60 py-2.5 pl-10 pr-9 text-sm text-ink placeholder:text-muted/75 focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted hover:text-ink cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {totalShown === 0 && (
        <div className="mt-12 rounded-3xl border border-ink/10 bg-white p-12 text-center">
          <p className="font-display text-lg font-bold text-ink">
            No matching services found for &ldquo;{query}&rdquo;
          </p>
          <p className="mt-2 text-sm text-muted">
            We still build custom requests! Clear your filter or send us your
            requirement directly.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
              className="rounded-full border border-ink/15 bg-cream px-5 py-2.5 text-sm font-semibold text-ink hover:bg-cream-soft cursor-pointer"
            >
              Reset filters
            </button>
            <EnquireButton
              enquiry={{
                title: `Custom Requirement: ${query}`,
                category: "Custom Request",
              }}
              label="Ask about this"
            />
          </div>
        </div>
      )}

      {/* Build Levels */}
      {filteredLevels.length > 0 && (
        <section className="mt-8 sm:mt-14" aria-labelledby="services-levels-heading">
          <div className="flex flex-wrap items-end justify-between gap-2 sm:gap-4 mb-4 sm:mb-6">
            <div>
              <h2
                id="services-levels-heading"
                className="font-display text-xl sm:text-3xl font-bold text-ink"
              >
                Build Levels ({filteredLevels.length})
              </h2>
              <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-muted">
                Four clear stages from simple pages to full custom web apps.
              </p>
            </div>
            <Link
              href="/plan/"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-electric hover:underline"
            >
              <span>Combine in planner</span>
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:gap-5 md:grid-cols-2">
            {filteredLevels.map((level) => (
              <article
                key={level.id}
                className={cn(
                  "flex flex-col justify-between rounded-2xl sm:rounded-3xl border p-4 sm:p-6 transition-transform duration-200 hover:-translate-y-0.5",
                  level.step === 4
                    ? "bg-ink text-cream border-lime/50"
                    : level.step === 3
                    ? "bg-electric text-white border-electric-dark"
                    : "bg-white text-ink border-ink/10"
                )}
              >
                <div>
                  <span
                    className={cn(
                      "inline-flex rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider",
                      level.step === 4 || level.step === 3
                        ? "bg-lime text-ink"
                        : "bg-cream text-electric"
                    )}
                  >
                    Level {level.step} of 4
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold">
                    {level.name}
                  </h3>
                  <p
                    className={cn(
                      "mt-2 text-sm leading-relaxed",
                      level.step === 4
                        ? "text-ink-muted"
                        : level.step === 3
                        ? "text-white/90"
                        : "text-muted"
                    )}
                  >
                    {level.description}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {level.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-2 text-sm">
                        <Check
                          className={cn(
                            "mt-0.5 h-4 w-4 shrink-0",
                            level.step === 4 || level.step === 3
                              ? "text-lime"
                              : "text-electric"
                          )}
                          aria-hidden="true"
                        />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-current/15 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium opacity-80">
                    Get a free quote
                  </span>
                  <EnquireButton
                    enquiry={{
                      title: level.name,
                      category: `Build Level ${level.step} of 4`,
                      buildLevel: level.id,
                    }}
                    label="Enquire"
                    variant={
                      level.step === 4 || level.step === 3 ? "lime" : "primary"
                    }
                    size="sm"
                  />
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Website Types */}
      {filteredTypes.length > 0 && (
        <section className="mt-10 sm:mt-16" aria-labelledby="services-types-heading">
          <h2
            id="services-types-heading"
            className="font-display text-xl sm:text-3xl font-bold text-ink"
          >
            Website Types ({filteredTypes.length})
          </h2>
          <p className="mt-0.5 sm:mt-1 mb-4 sm:mb-6 text-xs sm:text-sm text-muted">
            Common website formats we tailor for your business, brand, and audience.
          </p>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
            {filteredTypes.map((type) => (
              <article
                key={type.id}
                className="flex flex-col justify-between rounded-2xl sm:rounded-3xl border border-ink/10 bg-white p-3 sm:p-5 transition-colors hover:border-electric/50"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 sm:gap-3">
                    <span className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg sm:rounded-xl bg-cream text-electric">
                      <DynamicIcon name={type.iconName} className="h-4 w-4 sm:h-5 sm:w-5" />
                    </span>
                    <span className="hidden sm:inline-flex rounded-full bg-cream px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted">
                      {type.category}
                    </span>
                  </div>
                  <h3 className="mt-2.5 sm:mt-4 font-display text-[13px] sm:text-base font-bold text-ink leading-tight">
                    {type.name}
                  </h3>
                  <p className="mt-1 sm:mt-1.5 text-[11px] sm:text-sm leading-snug sm:leading-relaxed text-muted">
                    {type.description}
                  </p>
                </div>

                <div className="mt-3 sm:mt-5 pt-2.5 sm:pt-3 border-t border-cream-line flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <span className="hidden sm:inline text-[11px] font-medium text-muted truncate">
                    {type.recommendedLevel}
                  </span>
                  <EnquireButton
                    enquiry={{
                      title: `${type.name} Website`,
                      category: `Website Type • ${type.category}`,
                      websiteType: type.id,
                    }}
                    label="Enquire"
                    variant="outline"
                    size="sm"
                    showIcon={false}
                    className="w-full sm:w-auto py-1.5 sm:py-2 text-[11px] sm:text-xs"
                  />
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Extra Features */}
      {filteredFeatures.length > 0 && (
        <section className="mt-10 sm:mt-16" aria-labelledby="services-features-heading">
          <h2
            id="services-features-heading"
            className="font-display text-xl sm:text-3xl font-bold text-ink"
          >
            Extra Features ({filteredFeatures.length})
          </h2>
          <p className="mt-0.5 sm:mt-1 mb-4 sm:mb-6 text-xs sm:text-sm text-muted">
            Add any of these to a new website or upgrade an existing one.
          </p>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {filteredFeatures.map((feature) => (
              <article
                key={feature.id}
                className="flex flex-col justify-between rounded-2xl sm:rounded-3xl border border-ink/10 bg-white p-3.5 sm:p-5 transition-colors hover:border-ink/30"
              >
                <div className="flex items-start gap-2.5 sm:gap-3.5">
                  <span className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-lime text-ink">
                    <DynamicIcon name={feature.iconName} className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-sm sm:text-base font-bold text-ink leading-tight">
                      {feature.name}
                    </h3>
                    <p className="mt-0.5 sm:mt-1 text-[11.5px] sm:text-sm leading-snug sm:leading-relaxed text-muted">
                      {feature.description}
                    </p>
                  </div>
                </div>
                <div className="mt-2.5 sm:mt-5 pt-2.5 sm:pt-3 border-t border-cream-line flex items-center justify-between gap-2">
                  <span className="text-[10.5px] sm:text-[11px] font-medium text-muted">
                    {feature.group}
                  </span>
                  <EnquireButton
                    enquiry={{
                      title: feature.name,
                      category: `Extra Feature • ${feature.group}`,
                      features: [feature.id],
                    }}
                    label="Enquire"
                    variant="outline"
                    size="sm"
                    showIcon={false}
                    className="py-1 px-3 sm:py-2 sm:px-3.5 text-[11px] sm:text-xs"
                  />
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
