"use client";

import React, { useMemo, useState } from "react";
import { ExternalLink, Mail, MessageCircle } from "lucide-react";
import {
  buildEnquiryMessage,
  buildEnquirySubject,
  getGmailComposeUrl,
  getMailtoUrl,
  getWhatsAppUrl,
} from "@/lib/contact";
import { CopyButton } from "@/components/CopyButton";

const topics = [
  "General website enquiry",
  "Frontend Website",
  "Frontend + Backend",
  "Fullstack Website",
  "Admin Panel (add-on)",
  "Advanced Web Application",
  "Website Redesign",
];

export function ContactComposer() {
  const [topic, setTopic] = useState(topics[0]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const subject = useMemo(
    () => buildEnquirySubject({ title: topic }),
    [topic]
  );

  const body = useMemo(
    () =>
      buildEnquiryMessage({
        title: topic,
        senderName: name.trim() || undefined,
        message: [
          name.trim() ? `My name is ${name.trim()}.` : "",
          message.trim(),
        ]
          .filter(Boolean)
          .join("\n"),
      }),
    [topic, name, message]
  );

  return (
    <div className="rounded-2xl sm:rounded-[2rem] border border-ink/10 bg-white p-4 sm:p-8 lg:p-10 shadow-[0_14px_40px_-26px_rgba(16,16,20,0.28)]">
      <span className="inline-flex rounded-full bg-cream px-2.5 py-0.5 sm:px-3 sm:py-1 text-[10.5px] sm:text-xs font-semibold text-electric">
        Quick message builder • Nothing is stored
      </span>
      <h2 className="mt-2.5 sm:mt-3 font-display text-xl sm:text-3xl font-bold text-ink">
        Write once, send anywhere
      </h2>
      <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-muted">
        Fill in a quick note below and open it directly in WhatsApp, your email
        app, or Gmail — pre-filled and ready to send.
      </p>

      <div className="mt-4 sm:mt-6 grid grid-cols-1 gap-3 sm:gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-topic"
            className="block text-sm font-semibold text-ink"
          >
            What do you need?
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-ink/15 bg-cream/40 px-4 py-3 text-sm text-ink focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20"
          >
            {topics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-ink"
          >
            Your name (optional)
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-2 w-full rounded-2xl border border-ink/15 bg-cream/40 px-4 py-3 text-sm text-ink placeholder:text-muted/75 focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20"
          />
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-ink"
        >
          Short message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your business and what you would like the website to do..."
          className="mt-2 w-full rounded-2xl border border-ink/15 bg-cream/40 px-4 py-3 text-sm text-ink placeholder:text-muted/75 focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20"
        />
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={getWhatsAppUrl(body)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-lime hover:bg-ink-soft transition-colors"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Send on WhatsApp</span>
        </a>
        <a
          href={getMailtoUrl(subject, body)}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-electric px-6 py-3.5 text-sm font-semibold text-white hover:bg-electric-dark transition-colors"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span>Send by Email</span>
        </a>
        <a
          href={getGmailComposeUrl(subject, body)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-cream px-5 py-3.5 text-sm font-semibold text-ink hover:bg-cream-soft transition-colors"
        >
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          <span>Open in Gmail</span>
        </a>
        <CopyButton text={body} label="Copy message" copiedLabel="Copied!" />
      </div>
    </div>
  );
}
