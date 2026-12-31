import React from "react";
import { cn } from "@/lib/cn";

interface SectionHeaderProps {
  eyebrow?: string;
  headingStart: string;
  headingItalic?: string;
  headingEnd?: string;
  description?: string;
  theme?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  headingStart,
  headingItalic,
  headingEnd,
  description,
  theme = "light",
  align = "left",
  className,
}: SectionHeaderProps) {
  const isDark = theme === "dark";
  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl",
        className
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            "inline-flex items-center gap-1.5 sm:gap-2 rounded-full border px-2.5 py-0.5 sm:px-3.5 sm:py-1 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.12em]",
            isDark
              ? "border-cream/15 bg-cream/5 text-lime"
              : "border-ink/12 bg-white text-electric"
          )}
        >
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              isDark ? "bg-lime" : "bg-electric"
            )}
            aria-hidden="true"
          />
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "mt-3 sm:mt-5 font-display text-[1.55rem] sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12] sm:leading-[1.08]",
          isDark ? "text-cream" : "text-ink"
        )}
      >
        {headingStart}{" "}
        {headingItalic && (
          <span
            className={cn(
              "font-editorial font-normal tracking-normal text-[1.14em]",
              isDark ? "text-lime" : "text-electric"
            )}
          >
            {headingItalic}
          </span>
        )}
        {headingEnd ? ` ${headingEnd}` : ""}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-2 sm:mt-4 text-[13px] sm:text-lg leading-snug sm:leading-relaxed max-w-2xl",
            align === "center" && "mx-auto",
            isDark ? "text-ink-muted" : "text-muted"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
