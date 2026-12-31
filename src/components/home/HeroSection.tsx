"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/contact";
import { siteConfig } from "@/lib/site";
import { DeviceShowcase } from "./DeviceShowcase";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-cream bg-grid-light pt-5 pb-8 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-6 sm:gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-ink/12 bg-white px-2.5 py-1 sm:px-3.5 sm:py-1.5 text-[11px] sm:text-xs font-semibold text-ink shadow-xs"
            >
              <span className="flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-full bg-lime text-ink">
                <Sparkles className="h-2.5 w-2.5 sm:h-3 sm:w-3" aria-hidden="true" />
              </span>
              <span>
                {siteConfig.businessName} • {siteConfig.city} • Get a free quote
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3.5 sm:mt-6 font-display text-[2.15rem] sm:text-5xl md:text-6xl xl:text-[4.25rem] font-extrabold tracking-[-0.03em] leading-[1.03] text-ink"
            >
              Any website.{" "}
              <span className="block font-editorial font-normal tracking-normal text-[1.12em] text-electric">
                Any business.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 sm:mt-5 max-w-xl text-[13.5px] sm:text-lg lg:text-xl leading-snug sm:leading-relaxed text-muted"
            >
              From a crisp business page to a full web app with logins, payments,
              and an admin panel — built around your exact requirements.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 sm:mt-8 flex flex-row flex-wrap gap-2 sm:gap-3 sm:items-center"
            >
              <Link
                href="/plan/"
                className="group flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-electric px-3.5 py-2.5 sm:px-7 sm:py-4 text-xs sm:text-base font-semibold text-white shadow-[0_14px_30px_-12px_rgba(59,70,241,0.75)] transition-all hover:bg-electric-dark active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-2"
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
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full border-2 border-ink bg-lime px-3.5 py-2.5 sm:px-7 sm:py-4 text-xs sm:text-base font-semibold text-ink transition-all hover:bg-ink hover:text-lime active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="mt-4 sm:mt-8 flex flex-wrap gap-x-3 gap-y-1 sm:gap-x-5 sm:gap-y-2 text-[11px] sm:text-sm font-medium text-muted"
            >
              <span className="inline-flex items-center gap-1.5 sm:gap-2">
                <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-electric" aria-hidden="true" />
                Mobile-first & fast
              </span>
              <span className="inline-flex items-center gap-1.5 sm:gap-2">
                <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-lime-dark" aria-hidden="true" />
                Plain-English guidance
              </span>
              <span className="inline-flex items-center gap-1.5 sm:gap-2">
                <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-ink" aria-hidden="true" />
                No fixed prices — custom quote
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <DeviceShowcase />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
