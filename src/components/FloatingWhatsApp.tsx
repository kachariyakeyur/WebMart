"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/contact";

export function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with WebMartis on WhatsApp"
      className="fixed bottom-4 right-3 sm:bottom-6 sm:right-6 z-40 group inline-flex items-center gap-2.5 rounded-full bg-ink p-2.5 sm:px-4 sm:py-3 text-cream shadow-[0_14px_34px_-10px_rgba(16,16,20,0.65)] ring-2 ring-lime transition-all duration-200 hover:-translate-y-0.5 hover:bg-lime hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-2"
    >
      <span className="relative flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-lime text-ink transition-colors group-hover:bg-ink group-hover:text-lime">
        <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline text-sm font-semibold pr-1">
        WhatsApp
      </span>
    </a>
  );
}
