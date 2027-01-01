"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { getWhatsAppUrl } from "@/lib/contact";
import { BrandLogo } from "./BrandLogo";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/services/", label: "Services" },
  { href: "/plan/", label: "Plan" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

function isActivePath(pathname: string, href: string): boolean {
  const cleanCurrent = pathname === "/" ? "/" : `${pathname.replace(/\/+$/, "")}/`;
  return cleanCurrent === href;
}

export function Navbar() {
  const pathname = usePathname() || "/";
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;
  const setMobileOpen = (next: boolean) =>
    setOpenForPath(next ? pathname : null);
  const [scrolled, setScrolled] = useState(false);
  const prefersReduced = useReducedMotion();
  const navRef = useRef<HTMLElement | null>(null);
  const pillRef = useRef<HTMLSpanElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const hasMeasuredRef = useRef(false);
  const activeHref =
    navItems.find((item) => isActivePath(pathname, item.href))?.href ?? null;

  useLayoutEffect(() => {
    const updatePill = (instant: boolean) => {
      const navEl = navRef.current;
      const pillEl = pillRef.current;
      const activeEl = activeHref ? linkRefs.current[activeHref] : null;
      if (!navEl || !pillEl || !activeEl || navEl.offsetWidth === 0) {
        if (pillEl) pillEl.style.opacity = "0";
        return;
      }

      const targetX = activeEl.offsetLeft;
      const targetWidth = activeEl.offsetWidth;
      const skipMotion = instant || !hasMeasuredRef.current || prefersReduced;

      pillEl.style.transition = skipMotion
        ? "none"
        : "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), width 280ms cubic-bezier(0.22, 1, 0.36, 1)";
      pillEl.style.transform = `translate3d(${targetX}px, 0, 0)`;
      pillEl.style.width = `${targetWidth}px`;
      pillEl.style.opacity = "1";
      hasMeasuredRef.current = true;
    };

    updatePill(false);

    let cancelled = false;
    const handleResize = () => updatePill(true);
    window.addEventListener("resize", handleResize);

    if (document.fonts && document.fonts.status !== "loaded") {
      document.fonts.ready.then(() => {
        if (!cancelled) updatePill(true);
      });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("resize", handleResize);
    };
  }, [activeHref, prefersReduced]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPath(null);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-200",
          scrolled
            ? "border-b border-ink/10 bg-cream/90 backdrop-blur-md shadow-[0_6px_28px_-18px_rgba(16,16,20,0.28)]"
            : "border-b border-transparent bg-cream/75 backdrop-blur-sm"
        )}
      >
        <div className="mx-auto flex h-14 sm:h-18 max-w-7xl items-center justify-between gap-3 sm:gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            onClick={(e) => {
              if (isActivePath(pathname, "/")) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
            aria-label="WebMartis home"
          >
            <BrandLogo className="origin-left scale-[0.88] sm:scale-100" />
          </Link>

          <nav
            ref={navRef}
            aria-label="Primary navigation"
            className="relative hidden lg:flex items-center gap-1 rounded-full border border-ink/10 bg-white/80 p-1.5"
          >
            <span
              ref={pillRef}
              aria-hidden="true"
              style={{ opacity: 0 }}
              className="pointer-events-none absolute top-1.5 bottom-1.5 left-0 rounded-full bg-ink will-change-[transform,width]"
            />
            {navItems.map((item) => {
              const active = activeHref === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  ref={(el) => {
                    linkRefs.current[item.href] = el;
                  }}
                  className={cn(
                    "relative z-10 rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric",
                    active
                      ? "text-cream"
                      : "text-ink/80 hover:bg-cream-soft/80 hover:text-ink"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/plan/"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-electric px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-electric-dark active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-2"
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-ink/15 bg-white text-ink lg:hidden transition-colors hover:bg-ink hover:text-cream cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" id="mobile-nav-drawer">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className="absolute right-0 top-0 bottom-0 flex w-full max-w-[260px] flex-col bg-ink p-4 text-cream shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <BrandLogo theme="dark" className="origin-left scale-[0.86]" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:bg-cream hover:text-ink cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <nav
                aria-label="Mobile navigation links"
                className="mt-5 flex flex-col gap-1"
              >
                {navItems.map((item, idx) => {
                  const active = isActivePath(pathname, item.href);
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * idx, duration: 0.24 }}
                    >
                      <Link
                        href={item.href}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-3.5 py-2.5 font-display text-sm font-semibold transition-colors",
                          active
                            ? "bg-lime text-ink"
                            : "text-cream/90 hover:bg-ink-soft hover:text-lime"
                        )}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="mt-auto space-y-2 pt-4 border-t border-ink-line">
                <Link
                  href="/plan/"
                  className="flex w-full items-center justify-center gap-1.5 rounded-full bg-electric px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-electric-dark"
                >
                  <span>Get a Quote</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-1.5 rounded-full border border-cream/20 px-4 py-2.5 text-xs font-semibold text-lime transition-colors hover:bg-lime hover:text-ink"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
