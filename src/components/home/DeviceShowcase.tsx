"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  LayoutDashboard,
  MessageCircle,
  Pause,
  Play,
  ShoppingBag,
  Stethoscope,
  UtensilsCrossed,
} from "lucide-react";
import { cn } from "@/lib/cn";

type SceneId = "shop" | "restaurant" | "clinic" | "admin";

interface Scene {
  id: SceneId;
  label: string;
  url: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
}

const scenes: Scene[] = [
  {
    id: "shop",
    label: "Shop",
    url: "sample-store.webmart.demo",
    badge: "Concept • Storefront",
    icon: ShoppingBag,
  },
  {
    id: "restaurant",
    label: "Restaurant",
    url: "sample-kitchen.webmart.demo",
    badge: "Concept • Digital Menu",
    icon: UtensilsCrossed,
  },
  {
    id: "clinic",
    label: "Clinic",
    url: "sample-clinic.webmart.demo",
    badge: "Concept • Booking",
    icon: Stethoscope,
  },
  {
    id: "admin",
    label: "Admin",
    url: "admin.webmart.demo",
    badge: "Demo • Dashboard",
    icon: LayoutDashboard,
  },
];

export function DeviceShowcase() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const active = scenes[activeIndex];

  useEffect(() => {
    if (prefersReduced || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % scenes.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [prefersReduced, isPaused]);

  return (
    <div
      className="relative w-full max-w-2xl mx-auto lg:max-w-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Decorative accent blobs (pure CSS, fast) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-4 -right-3 sm:-top-6 sm:-right-4 h-20 w-20 sm:h-32 sm:w-32 rounded-full bg-lime/55 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-4 -left-3 sm:-bottom-8 sm:-left-4 h-24 w-24 sm:h-36 sm:w-36 rounded-full bg-electric/25 blur-2xl"
      />

      {/* Scene switcher pills */}
      <div className="relative z-20 mb-2.5 sm:mb-4 flex items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="Preview website examples"
          className="inline-flex flex-wrap items-center gap-0.5 sm:gap-1 rounded-full border border-ink/12 bg-white/90 p-0.5 sm:p-1 shadow-sm"
        >
          {scenes.map((scene, idx) => {
            const Icon = scene.icon;
            const selected = idx === activeIndex;
            return (
              <button
                key={scene.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "relative inline-flex items-center gap-1 sm:gap-1.5 rounded-full px-2.5 py-1 sm:px-3 sm:py-1.5 text-[10.5px] sm:text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric",
                  selected ? "text-cream" : "text-ink/75 hover:text-ink"
                )}
              >
                {selected && (
                  <motion.span
                    layoutId="device-showcase-tab"
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 rounded-full bg-ink"
                  />
                )}
                <Icon className="relative z-10 hidden sm:block h-3.5 w-3.5 shrink-0" />
                <span className="relative z-10">{scene.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setIsPaused((p) => !p)}
          aria-label={isPaused ? "Resume preview cycling" : "Pause preview cycling"}
          className="inline-flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full border border-ink/12 bg-white/90 text-ink hover:bg-cream-soft cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
        >
          {isPaused || prefersReduced ? (
            <Play className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          ) : (
            <Pause className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Browser + overlapping Phone composition (compact paired layout on mobile too) */}
      <div className="relative pb-7 pr-8 sm:pb-14 sm:pr-20 lg:pr-24">
        {/* Browser frame */}
        <div
          className={cn(
            "relative overflow-hidden rounded-2xl sm:rounded-3xl border shadow-[0_18px_44px_-20px_rgba(16,16,20,0.28)] sm:shadow-[0_26px_64px_-22px_rgba(16,16,20,0.28)] transition-colors duration-300",
            active.id === "admin"
              ? "border-ink-line bg-ink text-cream"
              : "border-ink/12 bg-white text-ink"
          )}
        >
          {/* Chrome top bar */}
          <div
            className={cn(
              "flex items-center gap-2 sm:gap-3 border-b px-2.5 py-1.5 sm:px-4 sm:py-3",
              active.id === "admin"
                ? "border-ink-line bg-ink-soft"
                : "border-ink/8 bg-cream/80"
            )}
          >
            <div className="flex items-center gap-1 sm:gap-1.5 shrink-0" aria-hidden="true">
              <span className="h-1.5 w-1.5 sm:h-2.5 sm:w-2.5 rounded-full bg-rose-400" />
              <span className="h-1.5 w-1.5 sm:h-2.5 sm:w-2.5 rounded-full bg-amber-400" />
              <span className="h-1.5 w-1.5 sm:h-2.5 sm:w-2.5 rounded-full bg-lime-dark" />
            </div>
            <div
              className={cn(
                "min-w-0 flex-1 truncate rounded-full px-2 py-0.5 sm:px-3 sm:py-1 text-[8.5px] sm:text-[11px] font-medium",
                active.id === "admin"
                  ? "bg-ink text-ink-muted"
                  : "bg-white text-muted border border-ink/8"
              )}
            >
              {active.url}
            </div>
            <span
              className={cn(
                "hidden sm:inline-flex shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold",
                active.id === "admin"
                  ? "bg-lime text-ink"
                  : "bg-electric/10 text-electric"
              )}
            >
              {active.badge}
            </span>
          </div>

          {/* Browser body */}
          <div className="relative min-h-[168px] sm:min-h-[300px] p-2.5 sm:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                {active.id === "shop" && <ShopDesktopView />}
                {active.id === "restaurant" && <RestaurantDesktopView />}
                {active.id === "clinic" && <ClinicDesktopView />}
                {active.id === "admin" && <AdminDesktopView />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Overlapping Phone frame — mini phone corner overlay on mobile, full size on sm+ */}
        <motion.div
          animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className={cn(
            "absolute bottom-0 right-0 w-[96px] sm:w-[168px] z-20 rounded-[1.1rem] sm:rounded-[1.85rem] border-[2.5px] sm:border-4 p-1.5 sm:p-2.5 shadow-[0_14px_30px_-10px_rgba(16,16,20,0.42)] sm:shadow-[0_24px_48px_-14px_rgba(16,16,20,0.42)]",
            active.id === "admin"
              ? "border-cream/90 bg-ink-soft text-cream"
              : "border-ink bg-white text-ink"
          )}
          aria-hidden="true"
        >
          {/* Phone notch */}
          <div className="mx-auto mb-1 sm:mb-2.5 h-1 sm:h-1.5 w-7 sm:w-12 rounded-full bg-current opacity-20" />
          <AnimatePresence mode="wait">
            <motion.div
              key={`${active.id}-phone`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="min-h-[96px] sm:min-h-[168px]"
            >
              {active.id === "shop" && (
                <div className="space-y-1 sm:space-y-2">
                  <div className="h-10 sm:h-20 rounded-lg sm:rounded-2xl bg-[#E8EAFD] flex items-center justify-center">
                    <ShoppingBag className="h-4 w-4 sm:h-7 sm:w-7 text-electric" />
                  </div>
                  <p className="font-display text-[7.5px] sm:text-xs font-bold leading-tight truncate">
                    Handwoven Tote
                  </p>
                  <div className="flex gap-0.5 sm:gap-1 text-[6.5px] sm:text-[9px] font-semibold">
                    <span className="rounded sm:rounded-md bg-ink px-1 sm:px-1.5 py-0.5 text-cream">
                      S
                    </span>
                    <span className="rounded sm:rounded-md bg-cream px-1 sm:px-1.5 py-0.5">
                      M
                    </span>
                    <span className="rounded sm:rounded-md bg-cream px-1 sm:px-1.5 py-0.5">
                      L
                    </span>
                  </div>
                  <div className="rounded-full bg-lime py-0.5 sm:py-1.5 text-center text-[6.5px] sm:text-[10px] font-bold text-ink truncate px-1">
                    WhatsApp Order
                  </div>
                </div>
              )}

              {active.id === "restaurant" && (
                <div className="space-y-1 sm:space-y-2">
                  <div className="rounded-md sm:rounded-xl bg-[#F1F7DA] p-1 sm:p-2.5">
                    <p className="text-[7px] sm:text-[10px] font-bold leading-tight">
                      QR Menu
                    </p>
                    <p className="hidden sm:block text-[9px] text-muted">
                      Tap items to add
                    </p>
                  </div>
                  {["Paneer Bowl", "Flatbread", "Masala Tea"].map((dish) => (
                    <div
                      key={dish}
                      className="flex items-center justify-between rounded sm:rounded-lg bg-cream/80 px-1 sm:px-2 py-0.5 sm:py-1.5 text-[6.5px] sm:text-[10px]"
                    >
                      <span className="font-medium truncate">{dish}</span>
                      <span className="font-bold text-electric ml-0.5">+</span>
                    </div>
                  ))}
                  <div className="rounded-full bg-ink py-0.5 sm:py-1.5 text-center text-[6.5px] sm:text-[10px] font-semibold text-lime">
                    Send Order (2)
                  </div>
                </div>
              )}

              {active.id === "clinic" && (
                <div className="space-y-1 sm:space-y-2">
                  <div className="flex items-center gap-1 sm:gap-2 rounded-md sm:rounded-xl bg-[#E6F4F1] p-1 sm:p-2">
                    <CalendarCheck className="h-2.5 w-2.5 sm:h-4 sm:w-4 text-electric shrink-0" />
                    <span className="text-[6.5px] sm:text-[10px] font-semibold truncate">
                      Book Slot
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-0.5 sm:gap-1.5 text-[6px] sm:text-[9px] font-semibold text-center">
                    <span className="rounded sm:rounded-lg bg-electric py-0.5 sm:py-1.5 text-white">
                      10:00
                    </span>
                    <span className="rounded sm:rounded-lg bg-cream py-0.5 sm:py-1.5">
                      11:30
                    </span>
                    <span className="rounded sm:rounded-lg bg-cream py-0.5 sm:py-1.5">
                      16:30
                    </span>
                    <span className="rounded sm:rounded-lg bg-cream py-0.5 sm:py-1.5">
                      18:00
                    </span>
                  </div>
                  <div className="rounded-full bg-ink py-0.5 sm:py-1.5 text-center text-[6.5px] sm:text-[10px] font-semibold text-cream">
                    Confirm Slot
                  </div>
                </div>
              )}

              {active.id === "admin" && (
                <div className="space-y-1 sm:space-y-2">
                  <span className="inline-block rounded-full bg-lime px-1.5 sm:px-2 py-0.5 text-[6px] sm:text-[9px] font-bold text-ink">
                    Demo Mobile
                  </span>
                  <div className="rounded-md sm:rounded-xl bg-ink p-1 sm:p-2.5 border border-ink-line">
                    <p className="hidden sm:block text-[9px] text-ink-muted">
                      Today&apos;s queue
                    </p>
                    <p className="font-display text-[7px] sm:text-xs font-bold text-cream sm:mt-0.5 leading-tight">
                      Orders &amp; Leads
                    </p>
                  </div>
                  <div className="space-y-0.5 sm:space-y-1.5 text-[6px] sm:text-[9px]">
                    <div className="flex justify-between rounded sm:rounded-lg bg-ink px-1 sm:px-2 py-0.5 sm:py-1.5 border border-ink-line">
                      <span>#102</span>
                      <span className="text-lime font-semibold">Packed</span>
                    </div>
                    <div className="flex justify-between rounded sm:rounded-lg bg-ink px-1 sm:px-2 py-0.5 sm:py-1.5 border border-ink-line">
                      <span>#104</span>
                      <span className="text-cream/80 font-semibold">Reply</span>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}

function ShopDesktopView() {
  return (
    <div className="space-y-2 sm:space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[7.5px] sm:text-[11px] font-semibold uppercase tracking-wider text-electric">
            Online Store
          </p>
          <h3 className="font-display text-[11px] sm:text-lg font-bold leading-tight truncate">
            Everyday Essentials Store
          </h3>
        </div>
        <span className="shrink-0 rounded-full bg-ink px-2 py-0.5 sm:px-3 sm:py-1 text-[8px] sm:text-xs font-semibold text-cream">
          Cart (2)
        </span>
      </div>
      <div className="grid grid-cols-3 gap-1.5 sm:gap-3">
        {[
          { name: "Cotton Tote", note: "3 colors", bg: "bg-[#E8EAFD]" },
          { name: "Linen Shirt", note: "In stock", bg: "bg-[#F1F7DA]" },
          { name: "Stone Mug", note: "New batch", bg: "bg-[#F7EAE6]" },
        ].map((item) => (
          <div
            key={item.name}
            className="rounded-lg sm:rounded-2xl border border-ink/8 bg-cream/55 p-1.5 sm:p-3"
          >
            <div
              className={cn(
                "h-9 sm:h-20 rounded-md sm:rounded-xl flex items-center justify-center",
                item.bg
              )}
            >
              <ShoppingBag className="h-3.5 w-3.5 sm:h-6 sm:w-6 text-ink/70" />
            </div>
            <p className="mt-1 sm:mt-2 font-display text-[8px] sm:text-xs font-bold truncate">
              {item.name}
            </p>
            <p className="text-[7px] sm:text-[11px] text-muted truncate">
              {item.note}
            </p>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between gap-2 rounded-lg sm:rounded-2xl bg-cream px-2 py-1 sm:px-4 sm:py-2.5 text-[7.5px] sm:text-xs pr-16 sm:pr-20">
        <span className="font-medium text-ink truncate">
          Search, filters, bag &amp; admin
        </span>
        <span className="hidden sm:inline-flex items-center gap-1 font-semibold text-electric shrink-0">
          <MessageCircle className="h-3.5 w-3.5" /> WhatsApp checkout
        </span>
      </div>
    </div>
  );
}

function RestaurantDesktopView() {
  return (
    <div className="space-y-2 sm:space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[7.5px] sm:text-[11px] font-semibold uppercase tracking-wider text-electric">
            Restaurant &amp; Café
          </p>
          <h3 className="font-display text-[11px] sm:text-lg font-bold leading-tight truncate">
            Fresh Kitchen Menu
          </h3>
        </div>
        <div className="flex gap-1 sm:gap-1.5 text-[7px] sm:text-[11px] font-semibold shrink-0">
          <span className="rounded-full bg-ink px-1.5 py-0.5 sm:px-2.5 sm:py-1 text-cream">
            All
          </span>
          <span className="rounded-full bg-cream px-1.5 py-0.5 sm:px-2.5 sm:py-1 text-ink">
            Veg
          </span>
          <span className="hidden sm:inline-flex rounded-full bg-cream px-2.5 py-1 text-ink">
            Specials
          </span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-1.5 sm:gap-2.5">
        {[
          { name: "Smoked Paneer Bowl", tag: "Chef pick" },
          { name: "Wood-Fired Pizza", tag: "Veg classic" },
          { name: "Crispy Herb Fries", tag: "Starter" },
          { name: "Cold Brew Coffee", tag: "House blend" },
        ].map((dish) => (
          <div
            key={dish.name}
            className="flex items-center justify-between gap-1 rounded-lg sm:rounded-2xl border border-ink/8 bg-cream/60 px-2 py-1.5 sm:px-3.5 sm:py-3"
          >
            <div className="min-w-0">
              <p className="font-display text-[7.5px] sm:text-xs font-bold truncate">
                {dish.name}
              </p>
              <p className="text-[6.5px] sm:text-[11px] text-muted truncate">
                {dish.tag}
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-lime px-1.5 py-0.5 sm:px-2.5 sm:py-1 text-[6.5px] sm:text-[10px] font-bold text-ink">
              + Add
            </span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between rounded-lg sm:rounded-2xl bg-ink px-2 py-1 sm:px-4 sm:py-2.5 text-[7.5px] sm:text-xs text-cream pr-16 sm:pr-4">
        <span className="truncate">QR menu • Pickup or delivery notes</span>
        <span className="hidden sm:inline font-semibold text-lime shrink-0">
          Direct order flow
        </span>
      </div>
    </div>
  );
}

function ClinicDesktopView() {
  return (
    <div className="space-y-2 sm:space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[7.5px] sm:text-[11px] font-semibold uppercase tracking-wider text-electric">
            Healthcare
          </p>
          <h3 className="font-display text-[11px] sm:text-lg font-bold leading-tight truncate">
            Clinic Booking Portal
          </h3>
        </div>
        <span className="shrink-0 rounded-full bg-[#E6F4F1] px-2 py-0.5 sm:px-3 sm:py-1 text-[7.5px] sm:text-[11px] font-semibold text-ink">
          Slots open
        </span>
      </div>
      <div className="grid grid-cols-2 gap-1.5 sm:gap-3">
        <div className="rounded-lg sm:rounded-2xl bg-[#E6F4F1] p-2 sm:p-4">
          <p className="font-display text-[8px] sm:text-xs font-bold leading-tight">
            Consultation &amp; Checkups
          </p>
          <p className="mt-0.5 sm:mt-1 text-[7px] sm:text-[11px] text-muted leading-snug">
            Doctor profiles, timings &amp; directions.
          </p>
          <p className="mt-1.5 sm:mt-3 inline-flex items-center gap-1 text-[7px] sm:text-[11px] font-semibold text-ink">
            <Clock className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 text-electric shrink-0" />
            <span>Mon – Sat</span>
          </p>
        </div>
        <div className="rounded-lg sm:rounded-2xl border border-ink/10 bg-cream/60 p-2 sm:p-4 space-y-1.5 sm:space-y-2.5">
          <p className="text-[7px] sm:text-[11px] font-semibold text-muted uppercase tracking-wider">
            Pick a slot
          </p>
          <div className="grid grid-cols-2 gap-1 sm:gap-1.5 text-[6.5px] sm:text-[11px] font-semibold text-center">
            <span className="rounded sm:rounded-xl bg-electric py-0.5 sm:py-1.5 text-white">
              10:00
            </span>
            <span className="rounded sm:rounded-xl bg-white py-0.5 sm:py-1.5 border border-ink/10">
              11:30
            </span>
            <span className="rounded sm:rounded-xl bg-white py-0.5 sm:py-1.5 border border-ink/10">
              17:00
            </span>
            <span className="rounded sm:rounded-xl bg-white py-0.5 sm:py-1.5 border border-ink/10">
              18:15
            </span>
          </div>
          <p className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-electric">
            <CheckCircle2 className="h-3.5 w-3.5" /> Saved in clinic database
          </p>
        </div>
      </div>
    </div>
  );
}

function AdminDesktopView() {
  return (
    <div className="space-y-2 sm:space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[7.5px] sm:text-[11px] font-semibold uppercase tracking-wider text-lime">
            Demo • Control Panel
          </p>
          <h3 className="font-display text-[11px] sm:text-lg font-bold text-cream leading-tight truncate">
            Owner Dashboard View
          </h3>
        </div>
        <span className="hidden sm:inline-flex rounded-full border border-cream/20 px-3 py-1 text-[11px] font-medium text-cream/90">
          Add • Edit • Delete
        </span>
      </div>
      <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5">
        {[
          { label: "Products", state: "Editable" },
          { label: "Orders", state: "Live" },
          { label: "Enquiries", state: "1 list" },
        ].map((tile) => (
          <div
            key={tile.label}
            className="rounded-lg sm:rounded-2xl border border-ink-line bg-ink-soft p-1.5 sm:p-3"
          >
            <p className="text-[7px] sm:text-[11px] text-ink-muted truncate">
              {tile.label}
            </p>
            <p className="mt-0.5 sm:mt-1 font-display text-[8px] sm:text-sm font-bold text-lime truncate">
              {tile.state}
            </p>
          </div>
        ))}
      </div>
      <div className="space-y-1 sm:space-y-2 pr-14 sm:pr-0">
        {[
          { title: "Sample Order #101", status: "Packed", tone: "bg-lime text-ink" },
          { title: "Sample Product — Tote", status: "Active", tone: "bg-electric text-white" },
          { title: "Sample Enquiry", status: "New", tone: "bg-cream/15 text-cream" },
        ].map((row) => (
          <div
            key={row.title}
            className="flex items-center justify-between gap-1 rounded-md sm:rounded-xl border border-ink-line bg-ink-soft px-2 py-1 sm:px-3.5 sm:py-2.5 text-[7.5px] sm:text-xs"
          >
            <span className="text-cream/90 truncate">{row.title}</span>
            <span
              className={cn(
                "shrink-0 rounded-full px-1.5 py-0.5 sm:px-2.5 text-[6.5px] sm:text-[10px] font-semibold",
                row.tone
              )}
            >
              {row.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
