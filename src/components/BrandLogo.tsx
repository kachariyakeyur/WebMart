import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/site";

interface BrandLogoProps {
  theme?: "light" | "dark";
  className?: string;
}

export function BrandLogo({ theme = "light", className }: BrandLogoProps) {
  const isDark = theme === "dark";
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="16"
          fill={isDark ? "#F7F5F0" : "#101014"}
        />
        <path
          d="M13 20L21 44L29 25L37 44L45 20"
          stroke={isDark ? "#101014" : "#F7F5F0"}
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="50" cy="43" r="5" fill="#C8F04B" />
        <rect x="47" y="17" width="7" height="14" rx="3.5" fill="#3B46F1" />
      </svg>
      <span
        className={cn(
          "font-display text-lg font-bold tracking-tight leading-none",
          isDark ? "text-cream" : "text-ink"
        )}
      >
        {siteConfig.businessName}
      </span>
    </span>
  );
}
