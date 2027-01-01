import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  buildEnquirySubject,
  getGmailComposeUrl,
  getMailtoUrl,
  getTelUrl,
  getWhatsAppUrl,
} from "@/lib/contact";
import { siteConfig } from "@/lib/site";
import { CopyButton } from "@/components/CopyButton";
import { ContactComposer } from "@/components/contact/ContactComposer";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Contact WebMartis — WhatsApp, Email & Phone",
  description:
    "Reach WebMartis directly via WhatsApp, email (mailto, Open in Gmail, or Copy), or phone. Based in Surat — get a free quote for your website.",
  path: "/contact/",
});

export default function ContactPage() {
  const defaultSubject = buildEnquirySubject();
  const defaultBody = siteConfig.defaultMessage;

  return (
    <>
      <section className="bg-ink text-cream bg-grid-dark py-9 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/5 px-2.5 py-0.5 sm:px-3.5 sm:py-1 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-lime">
            Contact • Free Quote
          </span>
          <h1 className="mt-3 sm:mt-5 max-w-3xl font-display text-[1.85rem] sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] sm:leading-[1.06]">
            Reach out the way{" "}
            <span className="font-editorial font-normal tracking-normal text-[1.12em] text-lime">
              you prefer.
            </span>
          </h1>
          <p className="mt-3 sm:mt-5 max-w-2xl text-[13px] sm:text-lg leading-snug sm:leading-relaxed text-ink-muted">
            Direct WhatsApp, email, or phone — no forms going into a black hole.
            Share a few lines about your business and we&apos;ll help you plan
            the right website.
          </p>
        </div>
      </section>

      <section className="bg-cream py-8 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* 3 Large Direct Contact Cards */}
          <div className="grid grid-cols-1 gap-3.5 sm:gap-6 lg:grid-cols-3">
            {/* WhatsApp Card */}
            <article className="flex flex-col justify-between rounded-2xl sm:rounded-[2rem] border border-ink/15 bg-lime p-5 sm:p-8 text-ink shadow-[0_18px_40px_-26px_rgba(16,16,20,0.3)]">
              <div>
                <span className="flex h-10 w-10 sm:h-13 sm:w-13 items-center justify-center rounded-xl sm:rounded-2xl bg-ink text-lime">
                  <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                </span>
                <p className="mt-3.5 sm:mt-5 text-[10.5px] sm:text-xs font-bold uppercase tracking-wider text-ink/70">
                  Fastest way to chat
                </p>
                <h2 className="mt-0.5 sm:mt-1 font-display text-xl sm:text-3xl font-extrabold tracking-tight">
                  WhatsApp
                </h2>
                <p className="mt-1 sm:mt-2 text-xs sm:text-sm leading-snug sm:leading-relaxed text-ink/80">
                  Send a pre-filled greeting, voice note, or screenshot of ideas
                  you like.
                </p>
                <p className="mt-2.5 sm:mt-4 font-display text-base sm:text-lg font-bold break-words">
                  {siteConfig.phoneDisplay}
                </p>
              </div>
              <div className="mt-4 sm:mt-7 flex flex-wrap gap-2 sm:gap-2.5">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-ink px-4 py-2.5 sm:px-5 sm:py-3.5 text-xs sm:text-sm font-bold text-lime hover:bg-ink-soft transition-colors"
                >
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </a>
                <CopyButton
                  text={siteConfig.phoneDisplay}
                  label="Copy"
                  copiedLabel="Copied"
                />
              </div>
            </article>

            {/* Email Card */}
            <article className="flex flex-col justify-between rounded-2xl sm:rounded-[2rem] border border-electric-dark bg-electric p-5 sm:p-8 text-white shadow-[0_18px_40px_-26px_rgba(59,70,241,0.55)]">
              <div>
                <span className="flex h-10 w-10 sm:h-13 sm:w-13 items-center justify-center rounded-xl sm:rounded-2xl bg-lime text-ink">
                  <Mail className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                </span>
                <p className="mt-3.5 sm:mt-5 text-[10.5px] sm:text-xs font-bold uppercase tracking-wider text-white/80">
                  Best for detailed briefs
                </p>
                <h2 className="mt-0.5 sm:mt-1 font-display text-xl sm:text-3xl font-extrabold tracking-tight">
                  Email
                </h2>
                <p className="mt-1 sm:mt-2 text-xs sm:text-sm leading-snug sm:leading-relaxed text-white/90">
                  Send your requirements using your email app, open Gmail in one
                  click, or copy the address.
                </p>
                <p className="mt-2.5 sm:mt-4 font-display text-base sm:text-lg font-bold break-all">
                  {siteConfig.email}
                </p>
              </div>
              <div className="mt-4 sm:mt-7 space-y-2 sm:space-y-2.5">
                <a
                  href={getMailtoUrl(defaultSubject, defaultBody)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-lime px-4 py-2.5 sm:px-5 sm:py-3.5 text-xs sm:text-sm font-bold text-ink hover:bg-white transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                  <span>Send Email (pre-filled)</span>
                </a>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={getGmailComposeUrl(defaultSubject, defaultBody)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/35 px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs font-semibold text-white hover:bg-white/15 transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open in Gmail</span>
                  </a>
                  <CopyButton
                    text={siteConfig.email}
                    label="Copy email"
                    copiedLabel="Copied!"
                    variant="ghost"
                    size="sm"
                    className="border border-white/35 text-white hover:bg-white/15"
                  />
                </div>
              </div>
            </article>

            {/* Phone Card */}
            <article className="flex flex-col justify-between rounded-2xl sm:rounded-[2rem] border border-ink-line bg-ink p-5 sm:p-8 text-cream shadow-[0_18px_40px_-26px_rgba(16,16,20,0.45)]">
              <div>
                <span className="flex h-10 w-10 sm:h-13 sm:w-13 items-center justify-center rounded-xl sm:rounded-2xl bg-cream text-ink">
                  <Phone className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                </span>
                <p className="mt-3.5 sm:mt-5 text-[10.5px] sm:text-xs font-bold uppercase tracking-wider text-lime">
                  Direct phone call
                </p>
                <h2 className="mt-0.5 sm:mt-1 font-display text-xl sm:text-3xl font-extrabold tracking-tight">
                  Mobile
                </h2>
                <p className="mt-1 sm:mt-2 text-xs sm:text-sm leading-snug sm:leading-relaxed text-ink-muted">
                  Prefer talking through your website idea directly? Tap to dial
                  or copy the number.
                </p>
                <p className="mt-2.5 sm:mt-4 font-display text-base sm:text-lg font-bold break-words">
                  {siteConfig.phoneDisplay}
                </p>
              </div>
              <div className="mt-4 sm:mt-7 flex flex-wrap gap-2 sm:gap-2.5">
                <a
                  href={getTelUrl()}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-cream px-4 py-2.5 sm:px-5 sm:py-3.5 text-xs sm:text-sm font-bold text-ink hover:bg-lime transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <CopyButton
                  text={siteConfig.phoneDisplay}
                  label="Copy"
                  copiedLabel="Copied"
                  variant="dark"
                />
              </div>
            </article>
          </div>

          {/* Composer + City/Socials */}
          <div className="mt-6 sm:mt-10 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ContactComposer />
            </div>

            <div className="lg:col-span-4 space-y-4 sm:space-y-6">
              <div className="rounded-2xl sm:rounded-[2rem] border border-ink/10 bg-white p-5 sm:p-7">
                <span className="inline-flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl sm:rounded-2xl bg-cream text-electric">
                  <MapPin className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-3 sm:mt-4 font-display text-lg sm:text-xl font-bold text-ink">
                  Based in {siteConfig.city}
                </h2>
                <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm leading-relaxed text-muted">
                  {siteConfig.serviceArea}
                </p>
                <Link
                  href="/plan/"
                  className="mt-3.5 sm:mt-5 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-electric hover:underline"
                >
                  <span>Use the 5-step Website Planner</span>
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="rounded-2xl sm:rounded-[2rem] border border-ink/10 bg-white p-5 sm:p-7">
                <h2 className="font-display text-lg sm:text-xl font-bold text-ink">
                  Social links
                </h2>
                <p className="mt-0.5 sm:mt-1 text-xs text-muted">
                  Handle: <strong className="text-ink">{siteConfig.socialHandle}</strong>
                </p>
                <div className="mt-3 sm:mt-4 grid grid-cols-2 gap-2 sm:gap-2.5">
                  {siteConfig.socialLinks.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between gap-2 rounded-2xl border border-ink/10 bg-cream/60 px-3.5 py-2.5 text-xs font-semibold text-ink hover:border-electric hover:text-electric transition-colors"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
