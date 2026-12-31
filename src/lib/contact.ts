import { siteConfig } from "./site";

export interface EnquiryContext {
  title: string;
  category?: string;
  message?: string;
  /** Set true when coming from the full Plan Your Website summary */
  isPlanSummary?: boolean;
  businessType?: string;
  websiteType?: string;
  buildLevel?: string;
  features?: string[];
  senderName?: string;
  cityOrCompany?: string;
}

export function buildEnquirySubject(ctx?: EnquiryContext): string {
  if (!ctx?.title) {
    return `Website Enquiry — ${siteConfig.businessName}`;
  }
  return `Website Enquiry: ${ctx.title} — ${siteConfig.businessName}`;
}

export function buildEnquiryMessage(ctx?: EnquiryContext): string {
  if (!ctx) {
    return siteConfig.defaultMessage;
  }

  const lines: string[] = [`Hi ${siteConfig.businessName},`, ""];

  if (ctx.isPlanSummary) {
    lines.push("Here is my website plan:");
    if (ctx.businessType) lines.push(`- Business type: ${ctx.businessType}`);
    if (ctx.websiteType) lines.push(`- Website type: ${ctx.websiteType}`);
    if (ctx.buildLevel) lines.push(`- Build level: ${ctx.buildLevel}`);
    if (ctx.features && ctx.features.length > 0) {
      lines.push(`- Extra features: ${ctx.features.join(", ")}`);
    }
    if (ctx.senderName) lines.push(`- Name: ${ctx.senderName}`);
    if (ctx.cityOrCompany) lines.push(`- Business / City: ${ctx.cityOrCompany}`);
    if (ctx.message?.trim()) {
      lines.push(`- Requirements: ${ctx.message.trim()}`);
    }
    lines.push("", "Please share how we can move forward and a free quote.");
    return lines.join("\n");
  }

  lines.push(
    `I am interested in: ${ctx.title}${ctx.category ? ` (${ctx.category})` : ""}.`
  );
  if (ctx.message?.trim()) {
    lines.push("", ctx.message.trim());
  }
  lines.push("", "Please share the next steps and a free quote.");
  return lines.join("\n");
}

export function getWhatsAppUrl(message?: string): string {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, "");
  const text = encodeURIComponent(message || siteConfig.defaultMessage);
  return `https://wa.me/${digits}?text=${text}`;
}

export function getMailtoUrl(subject: string, body: string): string {
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

export function getGmailComposeUrl(subject: string, body: string): string {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    siteConfig.email
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function getTelUrl(): string {
  const clean = siteConfig.phoneDigits.replace(/[^+\d]/g, "");
  return `tel:${clean}`;
}
