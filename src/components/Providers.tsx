"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { MotionConfig } from "framer-motion";
import type { EnquiryContext } from "@/lib/contact";
import { EnquiryModal } from "./EnquiryModal";

interface EnquiryModalContextValue {
  openEnquiry: (context: EnquiryContext) => void;
  closeEnquiry: () => void;
}

const EnquiryModalContext = createContext<EnquiryModalContextValue | null>(null);

export function useEnquiryModal(): EnquiryModalContextValue {
  const ctx = useContext(EnquiryModalContext);
  if (!ctx) {
    throw new Error("useEnquiryModal must be used within Providers");
  }
  return ctx;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [enquiry, setEnquiry] = useState<EnquiryContext | null>(null);

  const openEnquiry = useCallback((context: EnquiryContext) => {
    setEnquiry(context);
  }, []);

  const closeEnquiry = useCallback(() => {
    setEnquiry(null);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <EnquiryModalContext.Provider value={{ openEnquiry, closeEnquiry }}>
        {children}
        <EnquiryModal enquiry={enquiry} onClose={closeEnquiry} />
      </EnquiryModalContext.Provider>
    </MotionConfig>
  );
}
