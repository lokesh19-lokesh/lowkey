"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ANNOUNCEMENTS } from "@/data/editorial";

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="dark-surface bg-burgundy-dark text-champagne border-b border-champagne/15">
      <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-center px-4 text-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            initial={prefersReduced ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.35 }}
            className="text-[11px] font-normal tracking-[0.18em] uppercase text-champagne/95 truncate"
          >
            {ANNOUNCEMENTS[index]}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
