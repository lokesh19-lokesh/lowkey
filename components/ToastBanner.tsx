"use client";

import React from "react";
import { Check, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useStore } from "@/context/StoreContext";

export function ToastBanner() {
  const { toastMessage, dismissToast } = useStore();
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed bottom-6 right-6 z-50 flex max-w-sm justify-end"
    >
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 12 }}
            transition={{ duration: 0.28 }}
            className="pointer-events-auto flex items-center gap-3 border border-champagne/25 bg-burgundy-dark px-5 py-3.5 text-champagne shadow-xl"
          >
            <Check
              className="h-4 w-4 shrink-0 text-champagne"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <span className="text-xs tracking-wide">{toastMessage}</span>
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="ml-2 inline-flex h-6 w-6 items-center justify-center text-champagne/70 hover:text-champagne"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
