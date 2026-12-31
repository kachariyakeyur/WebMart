import React from "react";
import {
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock,
  GraduationCap,
  MapPin,
  MessageCircle,
  Package,
  Scissors,
  Search,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  UtensilsCrossed,
} from "lucide-react";
import type { WorkConcept } from "@/data/work-concepts";
import { cn } from "@/lib/cn";

export function ConceptVisual({
  visualKey,
  className,
}: {
  visualKey: WorkConcept["visualKey"];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-2xl border border-ink/10 p-3 sm:p-4 select-none",
        visualKey === "admin" ? "bg-ink text-cream" : "bg-white text-ink",
        className
      )}
      aria-hidden="true"
    >
      {/* Mini browser bar */}
      <div
        className={cn(
          "mb-3 flex items-center justify-between border-b pb-2",
          visualKey === "admin" ? "border-ink-line" : "border-ink/8"
        )}
      >
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400/80" />
          <span className="h-2 w-2 rounded-full bg-amber-400/80" />
          <span className="h-2 w-2 rounded-full bg-lime" />
        </div>
        <span
          className={cn(
            "rounded-full px-2.5 py-0.5 text-[10px] font-medium",
            visualKey === "admin"
              ? "bg-ink-soft text-ink-muted"
              : "bg-cream text-muted"
          )}
        >
          concept-preview
        </span>
      </div>

      {visualKey === "shop" && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-display text-xs font-bold tracking-tight">
              Sample Store
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-electric px-2 py-0.5 text-[10px] font-semibold text-white">
              <ShoppingBag className="h-2.5 w-2.5" /> Bag (2)
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Cotton Tote", tag: "In stock", bg: "bg-[#E8EAFD]" },
              { label: "Linen Shirt", tag: "Popular", bg: "bg-[#F1F7DA]" },
              { label: "Clay Mug", tag: "New", bg: "bg-[#F7EAE6]" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-ink/8 bg-cream/60 p-2"
              >
                <div
                  className={cn(
                    "aspect-square rounded-lg flex items-center justify-center",
                    item.bg
                  )}
                >
                  <Package className="h-5 w-5 text-ink/70" />
                </div>
                <p className="mt-1.5 text-[10px] font-semibold truncate">
                  {item.label}
                </p>
                <p className="text-[9px] text-muted">{item.tag}</p>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between rounded-xl bg-ink px-3 py-2 text-[10px] text-cream">
            <span>Size filter • S / M / L / XL</span>
            <span className="rounded-full bg-lime px-2 py-0.5 font-semibold text-ink">
              WhatsApp Order
            </span>
          </div>
        </div>
      )}

      {visualKey === "restaurant" && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold">
              <UtensilsCrossed className="h-3.5 w-3.5 text-electric" />
              Sample Kitchen
            </span>
            <span className="rounded-full bg-lime px-2 py-0.5 text-[10px] font-semibold text-ink">
              Open
            </span>
          </div>
          <div className="flex gap-1.5 text-[9px] font-medium">
            <span className="rounded-full bg-ink px-2 py-0.5 text-cream">
              All
            </span>
            <span className="rounded-full bg-cream px-2 py-0.5 text-ink">
              Veg
            </span>
            <span className="rounded-full bg-cream px-2 py-0.5 text-ink">
              Combos
            </span>
            <span className="rounded-full bg-cream px-2 py-0.5 text-ink">
              Drinks
            </span>
          </div>
          <div className="space-y-1.5">
            {[
              { name: "Paneer Tikka Bowl", note: "Freshly grilled" },
              { name: "Wood-Fired Pizza", note: "Veg classic" },
              { name: "Cold Coffee", note: "House blend" },
            ].map((dish) => (
              <div
                key={dish.name}
                className="flex items-center justify-between rounded-xl border border-ink/8 bg-cream/60 px-2.5 py-2"
              >
                <div>
                  <p className="text-[10px] font-semibold">{dish.name}</p>
                  <p className="text-[9px] text-muted">{dish.note}</p>
                </div>
                <span className="rounded-full border border-ink/15 bg-white px-2 py-0.5 text-[9px] font-semibold">
                  + Add
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {visualKey === "clinic" && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold">
              <Stethoscope className="h-3.5 w-3.5 text-electric" />
              Sample Clinic
            </span>
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[9px] font-semibold text-emerald-800">
              Booking open
            </span>
          </div>
          <div className="rounded-xl bg-[#E6F4F1] p-2.5">
            <p className="text-[10px] font-semibold text-ink">
              General & Dental Care
            </p>
            <p className="mt-0.5 text-[9px] text-muted flex items-center gap-1">
              <Clock className="h-2.5 w-2.5" /> Morning & Evening slots
            </p>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {["10:00 AM", "11:30 AM", "05:00 PM"].map((slot, idx) => (
              <span
                key={slot}
                className={cn(
                  "rounded-lg py-1.5 text-center text-[9px] font-semibold",
                  idx === 1
                    ? "bg-electric text-white"
                    : "border border-ink/10 bg-cream/60 text-ink"
                )}
              >
                {slot}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-between rounded-xl border border-ink/10 px-2.5 py-1.5 text-[9px]">
            <span className="text-muted">Patient confirmation</span>
            <span className="font-semibold text-electric inline-flex items-center gap-1">
              <CheckCircle2 className="h-3 w-3" /> Confirm slot
            </span>
          </div>
        </div>
      )}

      {visualKey === "admin" && (
        <div className="space-y-2.5">
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Orders", val: "Sample" },
              { label: "Enquiries", val: "Active" },
              { label: "Roles", val: "Admin" },
            ].map((card) => (
              <div
                key={card.label}
                className="rounded-xl border border-ink-line bg-ink-soft p-2"
              >
                <p className="text-[9px] text-ink-muted">{card.label}</p>
                <p className="mt-0.5 font-display text-[11px] font-bold text-lime">
                  {card.val}
                </p>
              </div>
            ))}
          </div>
          <div className="space-y-1.5">
            {[
              { row: "Item #101 • Update", state: "Done", tone: "bg-lime text-ink" },
              { row: "Order #102 • Dispatch", state: "Packed", tone: "bg-electric text-white" },
              { row: "Enquiry #103 • Reply", state: "New", tone: "bg-cream/15 text-cream" },
            ].map((item) => (
              <div
                key={item.row}
                className="flex items-center justify-between rounded-lg bg-ink-soft px-2.5 py-1.5 text-[9px]"
              >
                <span className="text-cream/90 truncate">{item.row}</span>
                <span
                  className={cn(
                    "ml-2 shrink-0 rounded-full px-2 py-0.5 font-semibold",
                    item.tone
                  )}
                >
                  {item.state}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1.5 rounded-lg border border-ink-line px-2.5 py-1.5 text-[9px] text-ink-muted">
            <Sparkles className="h-3 w-3 text-lime" />
            <span>Demo layout — add, edit & delete controls</span>
          </div>
        </div>
      )}

      {visualKey === "coaching" && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold">
              <GraduationCap className="h-3.5 w-3.5 text-electric" />
              Sample Academy
            </span>
            <span className="rounded-full bg-[#ECEAF9] px-2 py-0.5 text-[9px] font-semibold text-electric">
              Student Login
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              { title: "Morning Batch", sub: "Notes & Timetable" },
              { title: "Weekend Batch", sub: "Live Notices" },
            ].map((b) => (
              <div
                key={b.title}
                className="rounded-xl border border-ink/10 bg-cream/60 p-2.5"
              >
                <p className="text-[10px] font-semibold">{b.title}</p>
                <p className="mt-0.5 text-[9px] text-muted">{b.sub}</p>
              </div>
            ))}
          </div>
          <div className="rounded-xl bg-ink px-3 py-2 text-[9px] text-cream flex items-center justify-between">
            <span>Admission enquiries & fee view</span>
            <span className="text-lime font-semibold">Portal</span>
          </div>
        </div>
      )}

      {visualKey === "realestate" && (
        <div className="space-y-2.5">
          <div className="flex items-center gap-1.5 rounded-full border border-ink/10 bg-cream px-2.5 py-1.5 text-[9px] text-muted">
            <Search className="h-3 w-3 text-ink" />
            <span>Filter by area, type, bedrooms...</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              { title: "2 BHK Apartment", area: "Sample Area A" },
              { title: "Office Space", area: "Sample Area B" },
            ].map((p) => (
              <div
                key={p.title}
                className="rounded-xl border border-ink/10 bg-cream/50 p-2"
              >
                <div className="h-12 rounded-lg bg-[#E6EAF2] flex items-center justify-center">
                  <Building2 className="h-5 w-5 text-electric/80" />
                </div>
                <p className="mt-1.5 text-[10px] font-semibold">{p.title}</p>
                <p className="text-[9px] text-muted flex items-center gap-1">
                  <MapPin className="h-2.5 w-2.5" /> {p.area}
                </p>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-end text-[9px] font-semibold text-electric gap-1">
            <MessageCircle className="h-3 w-3" /> Request site visit
          </div>
        </div>
      )}

      {visualKey === "salon" && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold">
              <Scissors className="h-3.5 w-3.5 text-electric" />
              Sample Studio
            </span>
            <span className="rounded-full bg-[#F7EAE6] px-2 py-0.5 text-[9px] font-semibold text-ink">
              Slots open
            </span>
          </div>
          <div className="space-y-1.5">
            {["Haircut & Styling", "Skin & Care", "Bridal Consultation"].map(
              (svc) => (
                <div
                  key={svc}
                  className="flex items-center justify-between rounded-xl border border-ink/8 bg-cream/60 px-2.5 py-2 text-[10px]"
                >
                  <span className="font-medium">{svc}</span>
                  <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-electric">
                    <CalendarDays className="h-3 w-3" /> Book
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      )}

      {visualKey === "manufacturer" && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="font-display text-xs font-bold">
              Sample Catalog
            </span>
            <span className="rounded-full bg-electric/10 px-2 py-0.5 text-[9px] font-semibold text-electric">
              B2B Specs
            </span>
          </div>
          <div className="rounded-xl border border-ink/10 overflow-hidden text-[9px]">
            <div className="grid grid-cols-3 bg-ink text-cream px-2.5 py-1.5 font-semibold">
              <span>Product</span>
              <span>Grade</span>
              <span>Inquiry</span>
            </div>
            {[
              { p: "Textile Roll A", g: "Export" },
              { p: "Part Series B", g: "Custom" },
              { p: "Finish Sample C", g: "Bulk" },
            ].map((row) => (
              <div
                key={row.p}
                className="grid grid-cols-3 border-t border-ink/8 bg-cream/40 px-2.5 py-1.5"
              >
                <span className="font-medium truncate">{row.p}</span>
                <span className="text-muted">{row.g}</span>
                <span className="text-electric font-semibold">Quote →</span>
              </div>
            ))}
          </div>
          <div className="text-right text-[9px] text-muted">
            Direct email & bulk quote form
          </div>
        </div>
      )}
    </div>
  );
}
