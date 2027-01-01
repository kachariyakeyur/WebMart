import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { businessesServed } from "@/data/businesses";
import { siteConfig } from "@/lib/site";
import { FinalCta } from "@/components/home/FinalCta";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "About WebMartis",
  description:
    "Learn how WebMartis builds straightforward, mobile-first websites and web apps for businesses in Surat and online everywhere.",
  path: "/about/",
});

const principles = [
  {
    icon: MessageSquare,
    title: "Plain English, zero jargon",
    description:
      "You should never have to decode technical words to make a decision about your own website. Everything is explained simply and clearly.",
  },
  {
    icon: Smartphone,
    title: "Mobile first, always",
    description:
      "Most visitors check a business on their phone first. Every layout starts clean on small screens and expands smoothly to laptops and desktops.",
  },
  {
    icon: Compass,
    title: "Built to your requirements",
    description:
      "We do not push heavy features you will not use — nor squeeze a growing business into a rigid template. Scope matches what you actually need.",
  },
  {
    icon: ShieldCheck,
    title: "Clear ownership & honesty",
    description:
      "No fake numbers, no hidden lock-in, and no fixed one-size-fits-all prices. You get a custom quote upfront and keep ownership of your domain and site.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-ink text-cream bg-grid-dark py-9 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/5 px-2.5 py-0.5 sm:px-3.5 sm:py-1 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-lime">
            About {siteConfig.businessName}
          </span>
          <h1 className="mt-3 sm:mt-5 max-w-4xl font-display text-[1.85rem] sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] sm:leading-[1.06]">
            Practical websites, crafted{" "}
            <span className="font-editorial font-normal tracking-normal text-[1.12em] text-lime">
              around real work.
            </span>
          </h1>
          <p className="mt-3 sm:mt-5 max-w-2xl text-[13px] sm:text-lg leading-snug sm:leading-relaxed text-ink-muted">
            {siteConfig.businessName} exists for one straightforward goal: build
            clean, dependable websites and web applications for any business —
            without confusing jargon or forced packages.
          </p>
          <div className="mt-4 sm:mt-7 inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-ink-line bg-ink-soft px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm text-cream">
            <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-lime shrink-0" aria-hidden="true" />
            <span>{siteConfig.serviceArea}</span>
          </div>
        </div>
      </section>

      <section className="bg-cream py-10 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="How We Work"
            headingStart="Simple principles behind"
            headingItalic="every build"
          />

          <div className="mt-6 sm:mt-12 grid grid-cols-1 gap-3 sm:gap-5 md:grid-cols-2">
            {principles.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal
                  key={item.title}
                  delay={idx * 0.05}
                  className="rounded-2xl sm:rounded-3xl border border-ink/10 bg-white p-4 sm:p-7"
                >
                  <span className="flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-xl sm:rounded-2xl bg-lime text-ink">
                    <Icon className="h-4 w-4 sm:h-6 sm:w-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-3 sm:mt-5 font-display text-base sm:text-xl font-bold text-ink">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-base leading-snug sm:leading-relaxed text-muted">
                    {item.description}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-cream-soft border-y border-cream-line py-10 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="No Tech Guesswork"
                headingStart="From simple page to"
                headingItalic="full web app"
                description="Whether you just want people to find your shop on Google and message you on WhatsApp, or you need staff logins and dashboards, we match the technology to the task."
              />
              <div className="mt-5 sm:mt-7 flex flex-wrap gap-2.5 sm:gap-3">
                <Link
                  href="/services/"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-semibold text-lime hover:bg-ink-soft"
                >
                  <span>Explore services</span>
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-semibold text-ink hover:bg-cream"
                >
                  <span>Talk to us</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
              {businessesServed.map((biz) => (
                <div
                  key={biz.id}
                  className="rounded-xl sm:rounded-2xl border border-ink/10 bg-white p-3 sm:p-4"
                >
                  <p className="font-display text-xs sm:text-sm font-bold text-ink">
                    {biz.name}
                  </p>
                  <p className="mt-0.5 sm:mt-1 text-[10.5px] sm:text-xs text-muted">
                    {biz.idea}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="pt-10 sm:pt-16 bg-cream">
        <FinalCta />
      </div>
    </>
  );
}
