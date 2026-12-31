"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  Mail,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { buildLevels } from "@/data/build-levels";
import { businessesServed } from "@/data/businesses";
import { extraFeatures } from "@/data/features";
import { websiteTypes } from "@/data/website-types";
import { cn } from "@/lib/cn";
import {
  buildEnquiryMessage,
  buildEnquirySubject,
  getGmailComposeUrl,
  getMailtoUrl,
  getWhatsAppUrl,
} from "@/lib/contact";
import { CopyButton } from "@/components/CopyButton";
import { DynamicIcon } from "@/components/IconResolver";

const stepTitles = [
  "Business type",
  "Website type",
  "Build level",
  "Extra features",
  "Your details",
];

export function PlanBuilder() {
  const [step, setStep] = useState(0);
  const [businessId, setBusinessId] = useState<string>("");
  const [customBusiness, setCustomBusiness] = useState("");
  const [websiteTypeId, setWebsiteTypeId] = useState<string>("");
  const [buildLevelId, setBuildLevelId] = useState<string>("");
  const [featureIds, setFeatureIds] = useState<string[]>([]);
  const [senderName, setSenderName] = useState("");
  const [cityOrCompany, setCityOrCompany] = useState("");
  const [notes, setNotes] = useState("");

  // Pre-fill from URL query parameters on mount without using useSearchParams (static-export safe)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const levelParam = params.get("level");
    const typeParam = params.get("type");
    const featuresParam = params.get("features");

    const hasLevel = Boolean(
      levelParam && buildLevels.some((l) => l.id === levelParam)
    );
    const hasType = Boolean(
      typeParam && websiteTypes.some((t) => t.id === typeParam)
    );
    const validFeatures = featuresParam
      ? featuresParam
          .split(",")
          .map((id) => id.trim())
          .filter((id) => extraFeatures.some((f) => f.id === id))
      : [];

    if (!hasLevel && !hasType && validFeatures.length === 0) return;

    const timer = window.setTimeout(() => {
      if (hasLevel && levelParam) setBuildLevelId(levelParam);
      if (hasType && typeParam) setWebsiteTypeId(typeParam);
      if (validFeatures.length > 0) setFeatureIds(validFeatures);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const selectedBusiness = businessesServed.find((b) => b.id === businessId);
  const selectedWebsiteType = websiteTypes.find((t) => t.id === websiteTypeId);
  const selectedBuildLevel = buildLevels.find((l) => l.id === buildLevelId);
  const selectedFeatures = extraFeatures.filter((f) => featureIds.includes(f.id));

  const businessLabel =
    businessId === "other" && customBusiness.trim()
      ? customBusiness.trim()
      : selectedBusiness?.name;

  const toggleFeature = (id: string) => {
    setFeatureIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetAll = () => {
    setStep(0);
    setBusinessId("");
    setCustomBusiness("");
    setWebsiteTypeId("");
    setBuildLevelId("");
    setFeatureIds([]);
    setSenderName("");
    setCityOrCompany("");
    setNotes("");
  };

  const enquiryContext = useMemo(
    () => ({
      isPlanSummary: true,
      title: selectedWebsiteType
        ? `${selectedWebsiteType.name} Website`
        : selectedBuildLevel
        ? selectedBuildLevel.name
        : "Custom Website Plan",
      businessType: businessLabel,
      websiteType: selectedWebsiteType?.name,
      buildLevel: selectedBuildLevel
        ? `Level ${selectedBuildLevel.step}: ${selectedBuildLevel.name}`
        : undefined,
      features: selectedFeatures.map((f) => f.name),
      senderName: senderName.trim() || undefined,
      cityOrCompany: cityOrCompany.trim() || undefined,
      message: notes.trim() || undefined,
    }),
    [
      selectedWebsiteType,
      selectedBuildLevel,
      businessLabel,
      selectedFeatures,
      senderName,
      cityOrCompany,
      notes,
    ]
  );

  const summarySubject = useMemo(
    () => buildEnquirySubject(enquiryContext),
    [enquiryContext]
  );
  const summaryMessage = useMemo(
    () => buildEnquiryMessage(enquiryContext),
    [enquiryContext]
  );

  const hasAnySelection = Boolean(
    businessLabel ||
      selectedWebsiteType ||
      selectedBuildLevel ||
      selectedFeatures.length > 0 ||
      senderName.trim() ||
      notes.trim()
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-16">
      {/* Step indicator */}
      <div className="mb-5 sm:mb-8 flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1.5 sm:pb-2">
        {stepTitles.map((title, idx) => {
          const active = idx === step;
          const done =
            (idx === 0 && Boolean(businessLabel)) ||
            (idx === 1 && Boolean(selectedWebsiteType)) ||
            (idx === 2 && Boolean(selectedBuildLevel)) ||
            (idx === 3 && selectedFeatures.length > 0) ||
            (idx === 4 && Boolean(senderName.trim() || notes.trim()));
          return (
            <button
              key={title}
              type="button"
              onClick={() => setStep(idx)}
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 sm:gap-2 rounded-full border px-2.5 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric",
                active
                  ? "border-ink bg-ink text-lime"
                  : done
                  ? "border-electric/40 bg-electric/10 text-electric hover:bg-electric/15"
                  : "border-ink/12 bg-white text-muted hover:text-ink"
              )}
            >
              <span
                className={cn(
                  "flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-full text-[10px] sm:text-[11px] font-bold",
                  active
                    ? "bg-lime text-ink"
                    : done
                    ? "bg-electric text-white"
                    : "bg-cream text-ink"
                )}
              >
                {done && !active ? (
                  <Check className="h-2.5 w-2.5 sm:h-3 sm:w-3" aria-hidden="true" />
                ) : (
                  idx + 1
                )}
              </span>
              <span>{title}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left: Interactive selector */}
        <div className="lg:col-span-8">
          <div className="rounded-2xl sm:rounded-[2rem] border border-ink/10 bg-white p-4 sm:p-8 shadow-[0_14px_38px_-26px_rgba(16,16,20,0.28)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Step 1: Business type */}
                {step === 0 && (
                  <div>
                    <span className="text-[10.5px] sm:text-xs font-bold uppercase tracking-wider text-electric">
                      Step 1 of 5
                    </span>
                    <h2 className="mt-1 sm:mt-2 font-display text-lg sm:text-3xl font-bold text-ink leading-tight">
                      What kind of business is this for?
                    </h2>
                    <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-muted">
                      Choose the closest match. Not listed? Pick &ldquo;Any other
                      on request&rdquo; and type it in.
                    </p>

                    <div className="mt-4 sm:mt-6 grid grid-cols-2 gap-2 sm:gap-3 sm:grid-cols-3">
                      {businessesServed.map((biz) => {
                        const selected = businessId === biz.id;
                        return (
                          <button
                            key={biz.id}
                            type="button"
                            onClick={() => setBusinessId(biz.id)}
                            aria-pressed={selected}
                            className={cn(
                              "flex flex-col items-start rounded-xl sm:rounded-2xl border p-2.5 sm:p-4 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric",
                              selected
                                ? "border-ink bg-ink text-cream"
                                : "border-ink/10 bg-cream/55 text-ink hover:border-electric/50 hover:bg-cream"
                            )}
                          >
                            <span className="font-display text-xs sm:text-sm font-bold leading-tight">
                              {biz.name}
                            </span>
                            <span
                              className={cn(
                                "mt-0.5 sm:mt-1 text-[10.5px] sm:text-xs leading-snug",
                                selected ? "text-lime" : "text-muted"
                              )}
                            >
                              {biz.idea}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {businessId === "other" && (
                      <div className="mt-5">
                        <label
                          htmlFor="custom-business-type"
                          className="block text-sm font-semibold text-ink"
                        >
                          Describe your business
                        </label>
                        <input
                          id="custom-business-type"
                          type="text"
                          value={customBusiness}
                          onChange={(e) => setCustomBusiness(e.target.value)}
                          placeholder="e.g. Interior design studio, event planner, bakery..."
                          className="mt-2 w-full rounded-2xl border border-ink/15 bg-cream/40 px-4 py-3 text-sm text-ink placeholder:text-muted/75 focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20"
                        />
                      </div>
                    )}
                  </div>
                )}

                {/* Step 2: Website type */}
                {step === 1 && (
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-electric">
                      Step 2 of 5
                    </span>
                    <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-ink">
                      What type of website do you want?
                    </h2>
                    <p className="mt-2 text-sm text-muted">
                      Pick the main goal of the site. We can adjust pages and
                      combine ideas later.
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {websiteTypes.map((type) => {
                        const selected = websiteTypeId === type.id;
                        return (
                          <button
                            key={type.id}
                            type="button"
                            onClick={() => setWebsiteTypeId(type.id)}
                            aria-pressed={selected}
                            className={cn(
                              "flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric",
                              selected
                                ? "border-electric bg-electric text-white"
                                : "border-ink/10 bg-cream/50 text-ink hover:border-electric/50 hover:bg-cream"
                            )}
                          >
                            <span
                              className={cn(
                                "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                                selected
                                  ? "bg-lime text-ink"
                                  : "bg-white text-electric"
                              )}
                            >
                              <DynamicIcon
                                name={type.iconName}
                                className="h-5 w-5"
                              />
                            </span>
                            <div className="min-w-0">
                              <p className="font-display text-sm font-bold">
                                {type.name}
                              </p>
                              <p
                                className={cn(
                                  "mt-0.5 text-xs leading-relaxed",
                                  selected ? "text-white/90" : "text-muted"
                                )}
                              >
                                {type.description}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step 3: Build level */}
                {step === 2 && (
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-electric">
                      Step 3 of 5
                    </span>
                    <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-ink">
                      Which build level fits best?
                    </h2>
                    <p className="mt-2 text-sm text-muted">
                      Not sure? Pick your closest guess or skip ahead — we will
                      recommend the simplest fit with your free quote.
                    </p>

                    <div className="mt-6 space-y-3">
                      {buildLevels.map((level) => {
                        const selected = buildLevelId === level.id;
                        return (
                          <button
                            key={level.id}
                            type="button"
                            onClick={() => setBuildLevelId(level.id)}
                            aria-pressed={selected}
                            className={cn(
                              "flex w-full flex-col gap-2 rounded-2xl border p-5 text-left transition-all cursor-pointer sm:flex-row sm:items-center sm:justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric",
                              selected
                                ? "border-ink bg-ink text-cream"
                                : "border-ink/10 bg-cream/50 text-ink hover:border-ink/35 hover:bg-cream"
                            )}
                          >
                            <div>
                              <div className="flex items-center gap-2.5">
                                <span
                                  className={cn(
                                    "rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider",
                                    selected
                                      ? "bg-lime text-ink"
                                      : "bg-white text-electric"
                                  )}
                                >
                                  Level {level.step}
                                </span>
                                <span className="font-display text-base font-bold">
                                  {level.name}
                                </span>
                              </div>
                              <p
                                className={cn(
                                  "mt-1.5 text-sm",
                                  selected ? "text-ink-muted" : "text-muted"
                                )}
                              >
                                {level.tagline}
                              </p>
                            </div>
                            <span
                              className={cn(
                                "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border",
                                selected
                                  ? "border-lime bg-lime text-ink"
                                  : "border-ink/20 bg-white text-transparent"
                              )}
                              aria-hidden="true"
                            >
                              <Check className="h-4 w-4" />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step 4: Extra features */}
                {step === 3 && (
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-electric">
                      Step 4 of 5
                    </span>
                    <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-ink">
                      Pick any extra features you want
                    </h2>
                    <p className="mt-2 text-sm text-muted">
                      Select as many or as few as you like — or none at all.
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {extraFeatures.map((feature) => {
                        const selected = featureIds.includes(feature.id);
                        return (
                          <button
                            key={feature.id}
                            type="button"
                            onClick={() => toggleFeature(feature.id)}
                            aria-pressed={selected}
                            className={cn(
                              "flex items-start justify-between gap-3 rounded-2xl border p-4 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric",
                              selected
                                ? "border-ink bg-lime text-ink"
                                : "border-ink/10 bg-cream/50 text-ink hover:border-ink/30 hover:bg-cream"
                            )}
                          >
                            <div className="flex items-start gap-3">
                              <span
                                className={cn(
                                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                                  selected
                                    ? "bg-ink text-lime"
                                    : "bg-white text-electric"
                                )}
                              >
                                <DynamicIcon
                                  name={feature.iconName}
                                  className="h-4 w-4"
                                />
                              </span>
                              <div>
                                <p className="font-display text-sm font-bold">
                                  {feature.name}
                                </p>
                                <p
                                  className={cn(
                                    "mt-0.5 text-xs",
                                    selected ? "text-ink/80" : "text-muted"
                                  )}
                                >
                                  {feature.description}
                                </p>
                              </div>
                            </div>
                            <span
                              className={cn(
                                "mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                                selected
                                  ? "border-ink bg-ink text-lime"
                                  : "border-ink/25 bg-white text-transparent"
                              )}
                              aria-hidden="true"
                            >
                              <Check className="h-3 w-3" />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step 5: Name & message */}
                {step === 4 && (
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-electric">
                      Step 5 of 5
                    </span>
                    <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-ink">
                      Add your name and a quick note
                    </h2>
                    <p className="mt-2 text-sm text-muted">
                      Nothing you type here is stored on any server — it only
                      fills your WhatsApp or email message.
                    </p>

                    <div className="mt-6 space-y-4">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="planner-name"
                            className="block text-sm font-semibold text-ink"
                          >
                            Your name
                          </label>
                          <input
                            id="planner-name"
                            type="text"
                            value={senderName}
                            onChange={(e) => setSenderName(e.target.value)}
                            placeholder="Your name"
                            className="mt-2 w-full rounded-2xl border border-ink/15 bg-cream/40 px-4 py-3 text-sm text-ink placeholder:text-muted/75 focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="planner-city"
                            className="block text-sm font-semibold text-ink"
                          >
                            Business name or city (optional)
                          </label>
                          <input
                            id="planner-city"
                            type="text"
                            value={cityOrCompany}
                            onChange={(e) => setCityOrCompany(e.target.value)}
                            placeholder="e.g. Surat"
                            className="mt-2 w-full rounded-2xl border border-ink/15 bg-cream/40 px-4 py-3 text-sm text-ink placeholder:text-muted/75 focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="planner-notes"
                          className="block text-sm font-semibold text-ink"
                        >
                          Tell us about your requirements
                        </label>
                        <textarea
                          id="planner-notes"
                          rows={4}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Any pages, examples, languages, or questions you have in mind..."
                          className="mt-2 w-full rounded-2xl border border-ink/15 bg-cream/40 px-4 py-3 text-sm text-ink placeholder:text-muted/75 focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20"
                        />
                      </div>

                      <div className="rounded-2xl bg-cream p-4 text-xs text-muted flex items-start gap-2.5">
                        <ShieldCheck
                          className="h-4 w-4 text-electric shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>
                          Your plan stays right here in your browser. Click{" "}
                          <strong className="text-ink">Send on WhatsApp</strong>{" "}
                          or{" "}
                          <strong className="text-ink">Send by Email</strong> in
                          the summary card whenever you are ready.
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation controls */}
            <div className="mt-5 sm:mt-8 flex items-center justify-between gap-2 sm:gap-3 border-t border-cream-line pt-4 sm:pt-6">
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={step === 0}
                className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-ink/15 bg-white px-3.5 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-semibold text-ink transition-colors hover:bg-cream disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                <span>Back</span>
              </button>

              {step < stepTitles.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setStep((s) => Math.min(stepTitles.length - 1, s + 1))
                  }
                  className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-electric px-4 py-2 sm:px-6 sm:py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-electric-dark cursor-pointer"
                >
                  <span>Next: {stepTitles[step + 1]}</span>
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </button>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs font-bold text-ink">
                  <Check className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                  Ready to send →
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right: Live Summary Card */}
        <aside
          aria-label="Live website plan summary"
          className="lg:col-span-4 lg:sticky lg:top-24"
        >
          <div className="rounded-2xl sm:rounded-[2rem] border border-ink-line bg-ink p-4 sm:p-6 text-cream shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex rounded-full bg-lime px-2.5 py-0.5 sm:px-3 sm:py-1 text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider text-ink">
                  Live summary
                </span>
                <h2 className="mt-2 sm:mt-3 font-display text-lg sm:text-xl font-bold text-cream">
                  Your Website Plan
                </h2>
              </div>
              {hasAnySelection && (
                <button
                  type="button"
                  onClick={resetAll}
                  aria-label="Reset planner selections"
                  className="inline-flex items-center gap-1 rounded-full border border-cream/20 px-3 py-1.5 text-xs text-ink-muted hover:text-cream cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            <dl className="mt-5 space-y-3 border-y border-ink-line py-4 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-ink-muted shrink-0">Business</dt>
                <dd className="text-right font-medium text-cream">
                  {businessLabel || "Not selected yet"}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink-muted shrink-0">Website type</dt>
                <dd className="text-right font-medium text-cream">
                  {selectedWebsiteType?.name || "Not selected yet"}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink-muted shrink-0">Build level</dt>
                <dd className="text-right font-medium text-cream">
                  {selectedBuildLevel?.name || "Open to advice"}
                </dd>
              </div>
              <div>
                <dt className="text-ink-muted">Extra features</dt>
                <dd className="mt-1.5 flex flex-wrap gap-1.5">
                  {selectedFeatures.length > 0 ? (
                    selectedFeatures.map((feat) => (
                      <span
                        key={feat.id}
                        className="rounded-full bg-ink-soft border border-ink-line px-2.5 py-1 text-xs text-lime"
                      >
                        {feat.name}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-ink-muted">None selected</span>
                  )}
                </dd>
              </div>
              {(senderName.trim() || cityOrCompany.trim()) && (
                <div className="flex justify-between gap-3">
                  <dt className="text-ink-muted shrink-0">From</dt>
                  <dd className="text-right font-medium text-cream">
                    {[senderName.trim(), cityOrCompany.trim()]
                      .filter(Boolean)
                      .join(" • ")}
                  </dd>
                </div>
              )}
            </dl>

            <div className="mt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Get a free quote
              </p>
              <p className="mt-1 text-xs text-ink-muted leading-relaxed">
                No fixed prices and nothing is stored on this site. Choose how
                you want to send this summary:
              </p>
            </div>

            <div className="mt-5 space-y-2.5">
              <a
                href={getWhatsAppUrl(summaryMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-lime px-5 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-lime-dark"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send on WhatsApp</span>
              </a>

              <a
                href={getMailtoUrl(summarySubject, summaryMessage)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-electric px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-electric-dark"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send by Email</span>
              </a>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={getGmailComposeUrl(summarySubject, summaryMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-cream/20 px-3.5 py-2.5 text-xs font-medium text-cream transition-colors hover:border-lime hover:text-lime"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open in Gmail</span>
                </a>
                <CopyButton
                  text={summaryMessage}
                  label="Copy"
                  copiedLabel="Copied!"
                  variant="dark"
                  size="sm"
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
