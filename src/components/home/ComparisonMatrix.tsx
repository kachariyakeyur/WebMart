import React from "react";
import { Check, Minus } from "lucide-react";
import { buildLevels, comparisonRows } from "@/data/build-levels";
import { cn } from "@/lib/cn";
import { EnquireButton } from "@/components/EnquireButton";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

export function ComparisonMatrix() {
  return (
    <section
      id="compare-levels"
      className="bg-ink py-10 sm:py-24 lg:py-28 text-cream bg-grid-dark"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            theme="dark"
            eyebrow="Compare at a glance"
            headingStart="See what each"
            headingItalic="level unlocks"
            description="Every level builds cleanly on the one before it. No fixed price tags — ask for a free quote based on what your business actually needs."
          />
        </Reveal>

        {/* Desktop & large screen table */}
        <Reveal delay={0.08} className="mt-12 hidden lg:block">
          <div className="overflow-hidden rounded-3xl border border-ink-line bg-ink-soft">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-ink-line bg-ink/60">
                  <th
                    scope="col"
                    className="w-[26%] p-5 font-display text-sm font-semibold text-cream"
                  >
                    Capability
                  </th>
                  {buildLevels.map((level) => (
                    <th
                      key={level.id}
                      scope="col"
                      className={cn(
                        "p-4 text-center align-bottom",
                        level.step === 4 && "bg-electric/18"
                      )}
                    >
                      <span className="inline-block rounded-full bg-cream/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-lime">
                        Level {level.step}
                      </span>
                      <span className="mt-2 block font-display text-sm font-bold text-cream">
                        {level.shortName}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr
                    key={row.key}
                    className="border-b border-ink-line/70 transition-colors hover:bg-cream/[0.03]"
                  >
                    <th scope="row" className="p-5 font-normal">
                      <span className="block text-sm font-semibold text-cream">
                        {row.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-ink-muted">
                        {row.helper}
                      </span>
                    </th>
                    {buildLevels.map((level) => {
                      const included = level.capabilities[row.key];
                      return (
                        <td
                          key={`${row.key}-${level.id}`}
                          className={cn(
                            "p-4 text-center",
                            level.step === 4 && "bg-electric/12"
                          )}
                        >
                          {included === true ? (
                            <span
                              className="mx-auto inline-flex h-8 w-8 items-center justify-center rounded-full bg-lime text-ink"
                              aria-label="Included"
                            >
                              <Check className="h-4 w-4" aria-hidden="true" />
                            </span>
                          ) : included === "optional" ? (
                            <span className="mx-auto inline-flex items-center justify-center rounded-full border border-lime/50 bg-lime/15 px-2.5 py-1 text-[11px] font-semibold text-lime">
                              Optional
                            </span>
                          ) : (
                            <span
                              className="mx-auto inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-muted/50"
                              aria-label="Not included"
                            >
                              <Minus className="h-4 w-4" aria-hidden="true" />
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
                <tr>
                  <th scope="row" className="p-5 font-normal">
                    <span className="block text-sm font-semibold text-cream">
                      Pricing
                    </span>
                    <span className="mt-0.5 block text-xs text-ink-muted">
                      Based on your exact features
                    </span>
                  </th>
                  {buildLevels.map((level) => (
                    <td
                      key={`cta-${level.id}`}
                      className={cn(
                        "p-4 text-center",
                        level.step === 4 && "bg-electric/12"
                      )}
                    >
                      <EnquireButton
                        enquiry={{
                          title: level.name,
                          category: `Build Level ${level.step} of 4`,
                          buildLevel: level.id,
                        }}
                        label="Free quote"
                        variant={level.step === 4 ? "lime" : "outlineDark"}
                        size="sm"
                        showIcon={false}
                      />
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* Mobile & tablet cards */}
        <div className="mt-6 sm:mt-10 grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2 lg:hidden">
          {buildLevels.map((level, idx) => (
            <Reveal
              key={`card-${level.id}`}
              delay={idx * 0.04}
              className={cn(
                "rounded-2xl sm:rounded-3xl border p-4 sm:p-6 flex flex-col",
                level.step === 4
                  ? "border-lime/60 bg-electric/18"
                  : "border-ink-line bg-ink-soft"
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-block rounded-full bg-cream/10 px-2 py-0.5 sm:px-2.5 text-[10px] font-semibold uppercase tracking-wider text-lime">
                    Level {level.step} of 4
                  </span>
                  <h3 className="mt-1.5 sm:mt-2 font-display text-base sm:text-lg font-bold text-cream">
                    {level.name}
                  </h3>
                </div>
              </div>

              <ul className="mt-3 sm:mt-5 space-y-1.5 sm:space-y-2.5 flex-1">
                {comparisonRows.map((row) => {
                  const included = level.capabilities[row.key];
                  return (
                    <li
                      key={`${level.id}-${row.key}`}
                      className={cn(
                        "flex items-center gap-2 sm:gap-2.5 text-xs sm:text-sm",
                        included === true || included === "optional"
                          ? "text-cream"
                          : "text-ink-muted/60"
                      )}
                    >
                      {included === true ? (
                        <Check
                          className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-lime"
                          aria-hidden="true"
                        />
                      ) : included === "optional" ? (
                        <span className="shrink-0 rounded-full border border-lime/50 bg-lime/15 px-1.5 py-0.5 sm:px-2 text-[9.5px] sm:text-[10px] font-semibold text-lime">
                          Add-on
                        </span>
                      ) : (
                        <Minus
                          className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-ink-muted/50"
                          aria-hidden="true"
                        />
                      )}
                      <span>{row.label}</span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-cream/10">
                <EnquireButton
                  enquiry={{
                    title: level.name,
                    category: `Build Level ${level.step} of 4`,
                    buildLevel: level.id,
                  }}
                  label="Get a free quote"
                  variant={level.step === 4 ? "lime" : "outlineDark"}
                  className="w-full py-2 text-xs sm:py-2.5 sm:text-sm"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
