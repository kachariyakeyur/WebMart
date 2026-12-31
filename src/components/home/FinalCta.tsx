import React from "react";
import Link from "next/link";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import {
  buildEnquirySubject,
  getMailtoUrl,
  getWhatsAppUrl,
} from "@/lib/contact";
import { siteConfig } from "@/lib/site";
import { Reveal } from "@/components/Reveal";

export function FinalCta() {
  return (
    <section className="bg-cream pb-10 sm:pb-24 lg:pb-28 px-4 sm:px-6 lg:px-8">
      <Reveal className="mx-auto max-w-7xl overflow-hidden rounded-2xl sm:rounded-[2.25rem] bg-electric px-5 py-8 sm:px-12 sm:py-18 lg:px-16 lg:py-22 text-white relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-16 h-48 w-48 sm:h-64 sm:w-64 rounded-full bg-lime/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-12 h-48 w-48 sm:h-64 sm:w-64 rounded-full bg-ink/30 blur-3xl"
        />

        <div className="relative z-10 max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-lime px-2.5 py-0.5 sm:px-3.5 sm:py-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-ink">
            Get a free quote
          </span>
          <h2 className="mt-3.5 sm:mt-6 font-display text-2xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] sm:leading-[1.04]">
            Ready to build a website that fits{" "}
            <span className="font-editorial font-normal tracking-normal text-[1.14em] text-lime">
              your business?
            </span>
          </h2>
          <p className="mt-3 sm:mt-5 max-w-xl text-[13px] sm:text-lg leading-snug sm:leading-relaxed text-white/90">
            Pick your options in the interactive planner, or send a quick message
            on WhatsApp or email. No pressure and no fixed price surprises.
          </p>

          <div className="mt-5 sm:mt-9 flex flex-wrap gap-2 sm:gap-3 sm:items-center">
            <Link
              href="/plan/"
              className="group flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-lime px-4 py-2.5 sm:px-7 sm:py-4 text-xs sm:text-base font-bold text-ink transition-all hover:bg-white whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-electric"
            >
              <span>Plan Your Website</span>
              <ArrowRight
                className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform group-hover:translate-x-0.5 shrink-0"
                aria-hidden="true"
              />
            </Link>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-ink px-4 py-2.5 sm:px-7 sm:py-4 text-xs sm:text-base font-semibold text-cream transition-colors hover:bg-ink-soft whitespace-nowrap"
            >
              <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-lime shrink-0" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href={getMailtoUrl(buildEnquirySubject(), siteConfig.defaultMessage)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full border border-white/40 px-4 py-2.5 sm:px-6 sm:py-4 text-xs sm:text-base font-semibold text-white transition-colors hover:bg-white/15 whitespace-nowrap"
            >
              <Mail className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
              <span>Email Us</span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
