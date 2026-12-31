import React from "react";
import { AdminDemoPreview } from "@/components/home/AdminDemoPreview";
import { BuildStaircase } from "@/components/home/BuildStaircase";
import { BusinessMarquee } from "@/components/home/BusinessMarquee";
import { ComparisonMatrix } from "@/components/home/ComparisonMatrix";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCta } from "@/components/home/FinalCta";
import { HeroSection } from "@/components/home/HeroSection";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { TypesAndFeatures } from "@/components/home/TypesAndFeatures";
import { WorkPreview } from "@/components/home/WorkPreview";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Any website, for any business",
  description:
    "WebMart builds custom frontend websites, backend integrations, databases, admin panels, and web apps for any business. Based in Surat — get a free quote.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BusinessMarquee />
      <BuildStaircase />
      <ComparisonMatrix />
      <TypesAndFeatures />
      <AdminDemoPreview />
      <ProcessSteps />
      <WorkPreview />
      <FaqSection />
      <FinalCta />
    </>
  );
}
