"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export function LogoPreloader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const duration = prefersReduced ? 350 : 1250;
    const timer = setTimeout(() => {
      setVisible(false);
    }, duration);
    return () => clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading LOWKEY"
          initial={{ opacity: 1, y: 0 }}
          exit={
            prefersReduced
              ? { opacity: 0, transition: { duration: 0.25 } }
              : {
                  y: "-100%",
                  transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
                }
          }
          className="dark-surface fixed inset-0 z-50 flex flex-col items-center justify-center bg-burgundy-dark px-6 text-champagne"
        >
          {/* Ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 48%, rgba(246, 232, 204, 0.08) 0%, rgba(58, 7, 18, 0) 60%)",
            }}
          />

          <div className="relative z-10 flex flex-col items-center">
            <motion.div
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0, scale: 0.94, y: 8 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src="/images/lowkey-logo-champagne.png"
                alt="LOWKEY"
                width={240}
                height={80}
                priority
                className="h-12 sm:h-16 w-auto object-contain"
              />
            </motion.div>

            {/* Hairline Champagne Progress Bar */}
            <div className="mt-7 h-[1px] w-40 sm:w-52 overflow-hidden bg-champagne/20">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: prefersReduced ? 0.25 : 1.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: "left center" }}
                className="h-full w-full bg-champagne"
              />
            </div>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 0.75 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mt-4 text-[10px] font-medium uppercase tracking-[0.28em] text-champagne/75"
            >
              Maison de Beauté &amp; Santé
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
