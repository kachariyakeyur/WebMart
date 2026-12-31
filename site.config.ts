/**
 * WebMart — Central Business Configuration
 * Edit this file to update your business name, phone, WhatsApp, email, city,
 * site URL (for SEO sitemap/Open Graph), and social links across the entire site.
 */

export interface SocialLink {
  id: "instagram" | "x" | "linkedin" | "github";
  label: string;
  handle: string;
  url: string;
}

export interface SiteConfig {
  businessName: string;
  tagline: string;
  shortDescription: string;
  /** Public display phone number (also stripped to build tel: link) */
  phoneDisplay: string;
  /** Digits only, with country code, for tel: links */
  phoneDigits: string;
  /** Digits only, with country code, no + or spaces, for https://wa.me/ */
  whatsappNumber: string;
  email: string;
  city: string;
  country: string;
  serviceArea: string;
  /** Update this to your real domain before deploying so sitemap.xml & OG URLs match */
  siteUrl: string;
  /** Default greeting used in WhatsApp & email contact links */
  defaultMessage: string;
  /** Update handle or full profile URLs once your accounts are live */
  socialHandle: string;
  socialLinks: SocialLink[];
}

export const siteConfig: SiteConfig = {
  businessName: "WebMart",
  tagline: "Any website, for any business, built to your requirements",
  shortDescription:
    "WebMart builds custom websites and web apps — from simple business pages to databases, admin panels, and full applications — tailored to your business.",
  phoneDisplay: "+91 99999 99999",
  phoneDigits: "+919999999999",
  whatsappNumber: "919999999999",
  email: "connect@webmart.com",
  city: "Surat",
  country: "India",
  serviceArea: "Based in Surat, working with businesses everywhere online.",
  siteUrl: "https://webmart.com",
  defaultMessage:
    "Hi WebMart, I would like to discuss a website for my business and get a free quote.",
  socialHandle: "webmart",
  socialLinks: [
    {
      id: "instagram",
      label: "Instagram",
      handle: "@webmart",
      url: "https://instagram.com/webmart",
    },
    {
      id: "x",
      label: "X (Twitter)",
      handle: "@webmart",
      url: "https://x.com/webmart",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "webmart",
      url: "https://linkedin.com/company/webmart",
    },
    {
      id: "github",
      label: "GitHub",
      handle: "webmart",
      url: "https://github.com/webmart",
    },
  ],
};
