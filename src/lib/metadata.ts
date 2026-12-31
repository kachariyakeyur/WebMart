import type { Metadata } from "next";
import { siteConfig } from "./site";

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
}

export function createPageMetadata({
  title,
  description,
  path,
}: PageMetaOptions): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const fullUrl = new URL(normalizedPath, siteConfig.siteUrl).toString();
  const fullTitle =
    normalizedPath === "/"
      ? `${siteConfig.businessName} — ${title}`
      : `${title} | ${siteConfig.businessName}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: fullUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: fullUrl,
      siteName: siteConfig.businessName,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${siteConfig.businessName} — ${siteConfig.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/og-image.png"],
    },
  };
}
