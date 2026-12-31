"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Mail,
  MessageCircle,
  X,
} from "lucide-react";
import {
  buildEnquiryMessage,
  buildEnquirySubject,
  getMailtoUrl,
  getWhatsAppUrl,
  type EnquiryContext,
} from "@/lib/contact";
import { CopyButton } from "./CopyButton";

interface EnquiryModalProps {
  enquiry: EnquiryContext | null;
  onClose: () => void;
}

export function EnquiryModal({ enquiry, onClose }: EnquiryModalProps) {
  useEffect(() => {
    if (!enquiry) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [enquiry, onClose]);

  const modalKey = enquiry
    ? `${enquiry.title}-${enquiry.category ?? ""}-${enquiry.buildLevel ?? ""}-${enquiry.websiteType ?? ""}-${enquiry.message ?? ""}`
    : "closed";

  return (
    <AnimatePresence>
      {enquiry && (
        <EnquiryModalContent
          key={modalKey}
          enquiry={enquiry}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
}

function EnquiryModalContent({
  enquiry,
  onClose,
}: {
  enquiry: EnquiryContext;
  onClose: () => void;
}) {
  const [note, setNote] = useState(enquiry.message ?? "");

  const subject = useMemo(() => buildEnquirySubject(enquiry), [enquiry]);

  const message = useMemo(
    () => buildEnquiryMessage({ ...enquiry, message: note }),
    [enquiry, note]
  );

  const planHref = useMemo(() => {
    const params = new URLSearchParams();
    if (enquiry.buildLevel) params.set("level", enquiry.buildLevel);
    if (enquiry.websiteType) params.set("type", enquiry.websiteType);
    if (enquiry.features && enquiry.features.length > 0) {
      params.set("features", enquiry.features.join(","));
    }
    const qs = params.toString();
    return qs ? `/plan/?${qs}` : "/plan/";
  }, [enquiry]);

  return (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-cream border border-ink/10 p-6 sm:p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1 text-xs font-semibold text-ink">
                  Pre-filled enquiry • Free quote
                </span>
                <h2
                  id="enquiry-modal-title"
                  className="mt-3 font-display text-xl sm:text-2xl font-bold tracking-tight text-ink"
                >
                  {enquiry.title}
                </h2>
                {enquiry.category && (
                  <p className="mt-1 text-sm text-muted">{enquiry.category}</p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close enquiry dialog"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-colors hover:bg-ink hover:text-cream cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5">
              <label
                htmlFor="quick-enquiry-note"
                className="block text-sm font-medium text-ink"
              >
                Optional note about your business
              </label>
              <textarea
                id="quick-enquiry-note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Tell us what your business does, any pages you need, or when you'd like to start..."
                className="mt-2 w-full rounded-2xl border border-ink/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/20"
              />
            </div>

            <div className="mt-4 rounded-2xl border border-cream-line bg-white p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Message preview
                </span>
                <CopyButton
                  text={message}
                  label="Copy message"
                  copiedLabel="Copied!"
                  size="sm"
                />
              </div>
              <pre className="mt-2 whitespace-pre-wrap break-words font-sans text-xs sm:text-sm leading-relaxed text-ink/90">
                {message}
              </pre>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={getWhatsAppUrl(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-lime transition-colors hover:bg-ink-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Send on WhatsApp</span>
              </a>

              <a
                href={getMailtoUrl(subject, message)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-electric px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-electric-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-2"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Send by Email</span>
              </a>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-cream-line pt-4">
              <p className="text-xs text-muted">
                Nothing is stored on this website.
              </p>
              <Link
                href={planHref}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric hover:underline"
              >
                <span>Customize in full planner</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
  );
}
