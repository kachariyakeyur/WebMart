import React from "react";
import Link from "next/link";
import {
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
import { BrandLogo } from "./BrandLogo";
import { CopyButton } from "./CopyButton";

const footerNav = [
  { href: "/", label: "Home" },
  { href: "/services/", label: "Services" },
  { href: "/plan/", label: "Plan Your Website" },
  { href: "/work/", label: "Concept Work" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

export function Footer() {
  const defaultSubject = buildEnquirySubject();
  const defaultBody = siteConfig.defaultMessage;

  return (
    <footer className="relative bg-ink text-cream border-t border-ink-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-9 sm:py-16">
        <div className="grid grid-cols-1 gap-7 sm:gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
            >
              <BrandLogo theme="dark" className="origin-left scale-90 sm:scale-100" />
            </Link>
            <p className="mt-3 sm:mt-4 max-w-md text-[13px] sm:text-base leading-relaxed text-ink-muted">
              {siteConfig.tagline}. Clear communication, mobile-first craft, and
              a custom quote based on what your business actually needs.
            </p>
            <div className="mt-3.5 sm:mt-5 inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-ink-line bg-ink-soft px-3 py-1 sm:px-3.5 sm:py-1.5 text-[11px] sm:text-xs font-medium text-cream/90">
              <MapPin className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-lime" aria-hidden="true" />
              <span>
                {siteConfig.city}, {siteConfig.country} • Serving businesses
                online
              </span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-xs sm:text-sm font-semibold uppercase tracking-wider text-cream">
              Pages
            </h3>
            <ul className="mt-2.5 sm:mt-4 grid grid-cols-2 gap-x-4 gap-y-2 sm:block sm:space-y-2.5">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs sm:text-sm text-ink-muted transition-colors hover:text-lime"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <h3 className="font-display text-xs sm:text-sm font-semibold uppercase tracking-wider text-cream">
              Start a conversation
            </h3>
            <div className="mt-3 sm:mt-4 flex flex-col gap-2 sm:gap-3">
              <a
                href={getTelUrl()}
                className="inline-flex items-center gap-2.5 text-sm font-medium text-cream transition-colors hover:text-lime"
              >
                <Phone className="h-4 w-4 text-lime shrink-0" aria-hidden="true" />
                <span>{siteConfig.phoneDisplay}</span>
              </a>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={getMailtoUrl(defaultSubject, defaultBody)}
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-cream transition-colors hover:text-lime break-all"
                >
                  <Mail className="h-4 w-4 text-lime shrink-0" aria-hidden="true" />
                  <span>{siteConfig.email}</span>
                </a>
              </div>

              <div className="mt-2 flex flex-wrap gap-2.5">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2 text-xs font-semibold text-ink transition-colors hover:bg-lime-dark"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={getGmailComposeUrl(defaultSubject, defaultBody)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-4 py-2 text-xs font-medium text-cream transition-colors hover:border-lime hover:text-lime"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open in Gmail</span>
                </a>
                <CopyButton
                  text={siteConfig.email}
                  label="Copy email"
                  copiedLabel="Email copied"
                  variant="dark"
                  size="sm"
                />
              </div>

              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 pt-2">
                {siteConfig.socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted transition-colors hover:text-cream"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-7 sm:mt-12 flex flex-col gap-2 sm:gap-3 border-t border-ink-line pt-5 sm:pt-6 text-[11px] sm:text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.businessName}. Built in{" "}
            {siteConfig.city}.
          </p>
          <p>Static showcase • No user data stored • Get a free quote</p>
        </div>
      </div>
    </footer>
  );
}
