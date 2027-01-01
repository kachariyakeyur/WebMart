/**
 * WebMartis — Central Business Configuration
 * Edit this file to update your business name, phone, WhatsApp, email, city,
 * site URL (for SEO sitemap/Open Graph), and social links across the entire site.
 */

export interface SocialLink {
  id: "instagram";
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
  businessName: "WebMartis",
  tagline: "Any website, for any business, built to your requirements",
  shortDescription:
    "WebMartis builds custom websites and web apps — from simple business pages to databases, admin panels, and full applications — tailored to your business.",
  phoneDisplay: "+91 87330 76593",
  phoneDigits: "+918733076593",
  whatsappNumber: "918733076593",
  email: "web.martis1525@gmail.com",
  city: "Surat",
  country: "India",
  serviceArea: "Based in Surat, working with businesses everywhere online.",
  siteUrl: "https://webmartis.com",
  defaultMessage:
    "Hi WebMartis, I would like to discuss a website for my business and get a free quote.",
  socialHandle: "@web.martis",
  socialLinks: [
    {
      id: "instagram",
      label: "Instagram",
      handle: "@web.martis",
      url: "https://instagram.com/web.martis",
    },
  ],
};
