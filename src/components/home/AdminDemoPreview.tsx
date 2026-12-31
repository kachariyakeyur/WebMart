"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Inbox,
  LayoutDashboard,
  Package,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { EnquireButton } from "@/components/EnquireButton";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

type AdminTab = "overview" | "products" | "orders" | "enquiries";

interface DemoProduct {
  id: number;
  name: string;
  category: string;
  active: boolean;
}

interface DemoOrder {
  id: string;
  item: string;
  channel: string;
  status: "New" | "Packed" | "Completed";
}

interface DemoEnquiry {
  id: string;
  topic: string;
  source: string;
  replied: boolean;
}

const initialProducts: DemoProduct[] = [
  { id: 1, name: "Sample Product A", category: "Storefront", active: true },
  { id: 2, name: "Sample Service B", category: "Bookings", active: true },
  { id: 3, name: "Sample Seasonal Item C", category: "Catalog", active: false },
];

const initialOrders: DemoOrder[] = [
  { id: "Demo-101", item: "Sample Order (2 items)", channel: "Website", status: "New" },
  { id: "Demo-102", item: "Sample Booking Request", channel: "WhatsApp", status: "Packed" },
  { id: "Demo-103", item: "Sample Repeat Order", channel: "Website", status: "Completed" },
];

const initialEnquiries: DemoEnquiry[] = [
  { id: "Enq-01", topic: "Question about opening hours", source: "Contact form", replied: false },
  { id: "Enq-02", topic: "Bulk request for Sample Item A", source: "WhatsApp", replied: false },
  { id: "Enq-03", topic: "Reschedule booking slot", source: "Email", replied: true },
];

const nextStatus: Record<DemoOrder["status"], DemoOrder["status"]> = {
  New: "Packed",
  Packed: "Completed",
  Completed: "New",
};

export function AdminDemoPreview() {
  const [tab, setTab] = useState<AdminTab>("overview");
  const [products, setProducts] = useState<DemoProduct[]>(initialProducts);
  const [newItemName, setNewItemName] = useState("");
  const [orders, setOrders] = useState<DemoOrder[]>(initialOrders);
  const [enquiries, setEnquiries] = useState<DemoEnquiry[]>(initialEnquiries);

  const activeCount = products.filter((p) => p.active).length;
  const openOrders = orders.filter((o) => o.status !== "Completed").length;
  const pendingEnquiries = enquiries.filter((e) => !e.replied).length;

  const addSampleProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newItemName.trim();
    if (!trimmed) return;
    setProducts((prev) => [
      { id: Date.now(), name: trimmed, category: "Demo entry", active: true },
      ...prev,
    ]);
    setNewItemName("");
  };

  const tabs: Array<{ id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "products", label: "Content & Items", icon: Package },
    { id: "orders", label: "Orders", icon: ShoppingBag },
    { id: "enquiries", label: "Enquiries", icon: Inbox },
  ];

  return (
    <section
      id="admin-demo"
      className="bg-ink py-10 sm:py-24 lg:py-28 text-cream bg-grid-dark"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            theme="dark"
            eyebrow="Interactive Demo"
            headingStart="What an"
            headingItalic="admin panel"
            headingEnd="actually feels like"
            description="No code needed. Click around this interactive demo to see how you can update items, track orders, and handle enquiries on your own."
          />
          <div className="inline-flex items-center gap-1.5 sm:gap-2 self-start rounded-full border border-lime/40 bg-lime/15 px-3 py-1 sm:px-4 sm:py-2 text-[10.5px] sm:text-xs font-semibold text-lime shrink-0">
            <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            <span>Demo • Sample data only — resets on refresh</span>
          </div>
        </div>

        <Reveal delay={0.1} className="mt-6 sm:mt-12">
          <div className="overflow-hidden rounded-2xl sm:rounded-[2rem] border border-ink-line bg-ink-soft shadow-2xl">
            {/* Top window bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 border-b border-ink-line bg-ink px-3.5 py-2.5 sm:px-5 sm:py-4">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-lime" />
                </div>
                <span className="font-display text-xs sm:text-sm font-semibold text-cream">
                  Admin Control Panel
                </span>
                <span className="rounded-full bg-lime px-2 py-0.5 sm:px-2.5 text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider text-ink">
                  Demo
                </span>
              </div>
              <span className="hidden sm:inline text-xs text-ink-muted">
                Changes stay inside this browser tab only
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Sidebar tabs */}
              <div
                role="tablist"
                aria-label="Demo admin panel sections"
                className="flex gap-1 sm:gap-1.5 overflow-x-auto border-b border-ink-line p-2 sm:p-3 lg:col-span-3 lg:flex-col lg:border-b-0 lg:border-r lg:p-4"
              >
                {tabs.map((item) => {
                  const Icon = item.icon;
                  const active = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setTab(item.id)}
                      className={cn(
                        "inline-flex shrink-0 items-center gap-1.5 sm:gap-2.5 rounded-xl sm:rounded-2xl px-3 py-2 sm:px-4 sm:py-3 text-xs sm:text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime",
                        active
                          ? "bg-lime text-ink font-semibold"
                          : "text-ink-muted hover:bg-cream/5 hover:text-cream"
                      )}
                    >
                      <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
                <div className="hidden lg:block mt-auto pt-6">
                  <div className="rounded-2xl border border-ink-line bg-ink p-4">
                    <p className="text-xs font-semibold text-cream">
                      Want this for your business?
                    </p>
                    <p className="mt-1 text-xs text-ink-muted leading-relaxed">
                      Addable to Fullstack Website or included in Advanced Web Application.
                    </p>
                    <EnquireButton
                      enquiry={{
                        title: "Admin Panel Add-on",
                        category: "Fullstack Website • Optional Feature",
                        buildLevel: "fullstack",
                        features: ["admin-panel"],
                      }}
                      label="Enquire"
                      variant="lime"
                      size="sm"
                      className="mt-3 w-full"
                    />
                  </div>
                </div>
              </div>

              {/* Panel content */}
              <div className="p-3.5 sm:p-7 lg:col-span-9 min-h-[220px] sm:min-h-[320px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={tab}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                  >
                    {tab === "overview" && (
                      <div className="space-y-3.5 sm:space-y-6">
                        <div className="grid grid-cols-3 gap-2 sm:gap-4">
                          <div className="rounded-xl sm:rounded-2xl border border-ink-line bg-ink p-2.5 sm:p-5">
                            <p className="text-[10px] sm:text-xs text-ink-muted leading-tight">
                              Demo items
                            </p>
                            <p className="mt-1 sm:mt-2 font-display text-xl sm:text-3xl font-bold text-lime">
                              {activeCount}
                            </p>
                            <p className="hidden sm:block mt-1 text-xs text-ink-muted">
                              of {products.length} sample entries
                            </p>
                          </div>
                          <div className="rounded-xl sm:rounded-2xl border border-ink-line bg-ink p-2.5 sm:p-5">
                            <p className="text-[10px] sm:text-xs text-ink-muted leading-tight">
                              Open orders
                            </p>
                            <p className="mt-1 sm:mt-2 font-display text-xl sm:text-3xl font-bold text-cream">
                              {openOrders}
                            </p>
                            <p className="hidden sm:block mt-1 text-xs text-ink-muted">
                              Click Orders tab to update status
                            </p>
                          </div>
                          <div className="rounded-xl sm:rounded-2xl border border-ink-line bg-ink p-2.5 sm:p-5">
                            <p className="text-[10px] sm:text-xs text-ink-muted leading-tight">
                              Enquiries
                            </p>
                            <p className="mt-1 sm:mt-2 font-display text-xl sm:text-3xl font-bold text-cream">
                              {pendingEnquiries}
                            </p>
                            <p className="hidden sm:block mt-1 text-xs text-ink-muted">
                              Click Enquiries tab to mark replied
                            </p>
                          </div>
                        </div>

                        <div className="rounded-xl sm:rounded-2xl border border-ink-line bg-ink/70 p-3.5 sm:p-5">
                          <h3 className="font-display text-sm sm:text-base font-bold text-cream">
                            What you can control from a real admin panel
                          </h3>
                          <ul className="mt-2.5 sm:mt-3 grid grid-cols-1 gap-1.5 sm:gap-2.5 sm:grid-cols-2 text-xs sm:text-sm text-ink-muted">
                            {[
                              "Add, edit, or hide products & services",
                              "Update menu items, batches, or timings",
                              "Track order & booking statuses in one list",
                              "Read and reply to customer enquiries",
                            ].map((point) => (
                              <li key={point} className="flex items-center gap-2">
                                <CheckCircle2
                                  className="h-4 w-4 text-lime shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    {tab === "products" && (
                      <div className="space-y-5">
                        <form
                          onSubmit={addSampleProduct}
                          className="flex flex-col gap-2.5 sm:flex-row"
                        >
                          <label htmlFor="demo-item-input" className="sr-only">
                            Add a sample item name
                          </label>
                          <input
                            id="demo-item-input"
                            type="text"
                            value={newItemName}
                            onChange={(e) => setNewItemName(e.target.value)}
                            placeholder="Try adding a sample item (e.g. Weekend Workshop)"
                            className="flex-1 rounded-full border border-ink-line bg-ink px-4 py-2.5 text-sm text-cream placeholder:text-ink-muted/70 focus:border-lime focus:outline-none"
                          />
                          <button
                            type="submit"
                            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-ink hover:bg-lime-dark cursor-pointer"
                          >
                            <Plus className="h-4 w-4" aria-hidden="true" />
                            <span>Add demo item</span>
                          </button>
                        </form>

                        <div className="space-y-2.5">
                          {products.map((item) => (
                            <div
                              key={item.id}
                              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ink-line bg-ink px-4 py-3.5"
                            >
                              <div>
                                <p className="text-sm font-semibold text-cream">
                                  {item.name}
                                </p>
                                <p className="text-xs text-ink-muted">
                                  {item.category}
                                </p>
                              </div>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setProducts((prev) =>
                                      prev.map((p) =>
                                        p.id === item.id
                                          ? { ...p, active: !p.active }
                                          : p
                                      )
                                    )
                                  }
                                  className={cn(
                                    "rounded-full px-3 py-1 text-xs font-semibold cursor-pointer transition-colors",
                                    item.active
                                      ? "bg-lime text-ink"
                                      : "border border-cream/20 text-ink-muted hover:text-cream"
                                  )}
                                >
                                  {item.active ? "Visible" : "Hidden"}
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setProducts((prev) =>
                                      prev.filter((p) => p.id !== item.id)
                                    )
                                  }
                                  aria-label={`Remove ${item.name} from demo`}
                                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink-line text-ink-muted hover:border-rose-400 hover:text-rose-300 cursor-pointer"
                                >
                                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {tab === "orders" && (
                      <div className="space-y-3">
                        <p className="text-xs text-ink-muted">
                          Click any status badge to cycle its sample state (New → Packed → Completed).
                        </p>
                        {orders.map((order) => (
                          <div
                            key={order.id}
                            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ink-line bg-ink px-4 py-4"
                          >
                            <div>
                              <p className="text-sm font-semibold text-cream">
                                {order.id} • {order.item}
                              </p>
                              <p className="text-xs text-ink-muted">
                                Channel: {order.channel}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                setOrders((prev) =>
                                  prev.map((o) =>
                                    o.id === order.id
                                      ? { ...o, status: nextStatus[o.status] }
                                      : o
                                  )
                                )
                              }
                              className={cn(
                                "rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer transition-colors",
                                order.status === "New" &&
                                  "bg-electric text-white",
                                order.status === "Packed" &&
                                  "bg-lime text-ink",
                                order.status === "Completed" &&
                                  "bg-cream/15 text-cream"
                              )}
                            >
                              {order.status}
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {tab === "enquiries" && (
                      <div className="space-y-3">
                        <p className="text-xs text-ink-muted">
                          All customer messages land cleanly in one place. Toggle any sample enquiry below.
                        </p>
                        {enquiries.map((item) => (
                          <div
                            key={item.id}
                            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ink-line bg-ink px-4 py-4"
                          >
                            <div>
                              <p className="text-sm font-semibold text-cream">
                                {item.topic}
                              </p>
                              <p className="text-xs text-ink-muted">
                                {item.id} • Via {item.source}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                setEnquiries((prev) =>
                                  prev.map((e) =>
                                    e.id === item.id
                                      ? { ...e, replied: !e.replied }
                                      : e
                                  )
                                )
                              }
                              className={cn(
                                "rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer transition-colors",
                                item.replied
                                  ? "bg-cream/15 text-cream"
                                  : "bg-lime text-ink"
                              )}
                            >
                              {item.replied ? "Replied" : "Mark replied"}
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="mt-4 sm:mt-6 pt-3.5 sm:pt-5 border-t border-ink-line lg:hidden">
                  <EnquireButton
                    enquiry={{
                      title: "Admin Panel Add-on",
                      category: "Fullstack Website • Optional Feature",
                      buildLevel: "fullstack",
                      features: ["admin-panel"],
                    }}
                    label="Enquire about an Admin Panel"
                    variant="lime"
                    className="w-full py-2 text-xs sm:py-2.5 sm:text-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
