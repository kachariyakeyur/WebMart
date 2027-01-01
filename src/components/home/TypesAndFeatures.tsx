"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { extraFeatures } from "@/data/features";
import { websiteTypes } from "@/data/website-types";
import { EnquireButton } from "@/components/EnquireButton";
import { DynamicIcon } from "@/components/IconResolver";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

const homeTypeIds = [
  "business",
  "ecommerce",
  "booking-appointment",
  "restaurant-ordering",
  "school-coaching",
  "clinic",
  "travel",
  "redesign",
];

const homeFeatureIds = [
  "admin-panel",
  "user-login",
  "online-payments",
  "whatsapp-ordering",
  "booking-calendar",
  "seo",
];

export function TypesAndFeatures() {
  const featuredTypes = homeTypeIds
    .map((id) => websiteTypes.find((t) => t.id === id))
    .filter((t): t is (typeof websiteTypes)[number] => Boolean(t));

  const featuredFeatures = homeFeatureIds
    .map((id) => extraFeatures.find((f) => f.id === id))
    .filter((f): f is (typeof extraFeatures)[number] => Boolean(f))
    .map((feature) =>
      feature.id === "user-login"
        ? {
            ...feature,
            name: "User / Google Login",
            description:
              "Secure sign-up and sign-in with email or one-click Google login.",
          }
        : feature
    );

  return (
    <section className="bg-cream py-10 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Website Types */}
        <div className="flex flex-col gap-3 sm:gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Website Types"
            headingStart="Whatever kind of site you need —"
            headingItalic="we build it"
            description="Popular website types shown below. View all 16 types on our Services page."
          />
          <Link
            href="/services/"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-electric hover:underline shrink-0"
          >
            <span>See all website types</span>
            <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 sm:mt-10 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
          {featuredTypes.map((type, idx) => (
            <Reveal
              key={type.id}
              delay={Math.min(idx * 0.025, 0.2)}
              className="group flex flex-col justify-between rounded-2xl sm:rounded-3xl border border-ink/10 bg-white p-3 sm:p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-electric/50 hover:shadow-[0_14px_34px_-20px_rgba(59,70,241,0.35)]"
            >
              <div>
                <div className="flex items-start justify-between gap-2 sm:gap-3">
                  <span className="flex h-8 w-8 sm:h-11 sm:w-11 items-center justify-center rounded-xl sm:rounded-2xl bg-cream text-electric transition-colors group-hover:bg-electric group-hover:text-white">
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
              <div className="mt-3 sm:mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-t border-cream-line pt-2.5 sm:pt-3.5">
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
            </Reveal>
          ))}
        </div>

        {/* Extra Features */}
        <div className="mt-10 sm:mt-24 rounded-2xl sm:rounded-[2rem] border border-ink/10 bg-cream-soft p-4 sm:p-10 lg:p-12">
          <div className="flex flex-col gap-3 sm:gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow="Extra Features"
              headingStart="Add the exact tools"
              headingItalic="your business runs on"
              description="Popular add-ons shown below. See all 12 features on our Services page."
            />
            <Link
              href="/services/"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-electric hover:underline shrink-0"
            >
              <span>See all features</span>
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 sm:mt-10 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3">
            {featuredFeatures.map((feature, idx) => (
              <Reveal
                key={feature.id}
                delay={Math.min(idx * 0.025, 0.18)}
                className="group flex flex-col justify-between rounded-xl sm:rounded-2xl border border-ink/10 bg-white p-3 sm:p-5 transition-colors hover:border-ink/30"
              >
                <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-3.5">
                  <span className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-lime text-ink">
                    <DynamicIcon name={feature.iconName} className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[13px] sm:text-base font-bold text-ink leading-tight">
                      {feature.name}
                    </h3>
                    <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-sm leading-snug sm:leading-relaxed text-muted">
                      {feature.description}
                    </p>
                  </div>
                </div>
                <div className="mt-2.5 sm:mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 pt-2.5 sm:pt-3 border-t border-cream-line">
                  <span className="hidden sm:inline text-[11px] font-medium text-muted">
                    {feature.group}
                  </span>
                  <EnquireButton
                    enquiry={{
                      title: feature.name,
                      category: `Extra Feature • ${feature.group}`,
                      features:
                        feature.id === "user-login"
                          ? ["user-login", "google-login"]
                          : [feature.id],
                    }}
                    label="Enquire"
                    variant="outline"
                    size="sm"
                    showIcon={false}
                    className="w-full sm:w-auto py-1.5 sm:py-2 px-3 sm:px-3.5 text-[11px] sm:text-xs"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
