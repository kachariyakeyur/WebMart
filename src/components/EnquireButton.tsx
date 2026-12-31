"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import type { EnquiryContext } from "@/lib/contact";
import { cn } from "@/lib/cn";
import { useEnquiryModal } from "./Providers";

interface EnquireButtonProps {
  enquiry: EnquiryContext;
  label?: string;
  variant?: "primary" | "lime" | "dark" | "outline" | "outlineDark";
  size?: "sm" | "md";
  className?: string;
  showIcon?: boolean;
}

export function EnquireButton({
  enquiry,
  label = "Enquire",
  variant = "primary",
  size = "md",
  className,
  showIcon = true,
}: EnquireButtonProps) {
  const { openEnquiry } = useEnquiryModal();

  return (
    <button
      type="button"
      onClick={() => openEnquiry(enquiry)}
      className={cn(
        "group inline-flex items-center justify-center gap-1.5 rounded-full font-medium transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-2",
        size === "sm" ? "px-3.5 py-2 text-xs" : "px-5 py-2.5 text-sm",
        variant === "primary" &&
          "bg-electric text-white hover:bg-electric-dark active:scale-[0.98]",
        variant === "lime" &&
          "bg-lime text-ink hover:bg-lime-dark active:scale-[0.98] focus-visible:ring-lime focus-visible:ring-offset-ink",
        variant === "dark" &&
          "bg-ink text-cream hover:bg-ink-soft active:scale-[0.98]",
        variant === "outline" &&
          "border border-ink/20 bg-white/80 text-ink hover:border-ink hover:bg-white",
        variant === "outlineDark" &&
          "border border-cream/25 bg-transparent text-cream hover:border-lime hover:text-lime focus-visible:ring-lime focus-visible:ring-offset-ink",
        className
      )}
    >
      <span>{label}</span>
      {showIcon && (
        <ArrowUpRight
          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </button>
  );
}
