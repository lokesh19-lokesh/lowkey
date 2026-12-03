"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { CATEGORIES } from "@/data/categories";

export function CategoryShowcase() {
  const prefersReduced = useReducedMotion();
  const pillars = CATEGORIES.slice(0, 3);
  const subCategories = CATEGORIES.slice(3);

  const mobileRailRef = useRef<HTMLDivElement>(null);
  const [activePillarIdx, setActivePillarIdx] = useState(0);

  const handleMobileScroll = () => {
    const rail = mobileRailRef.current;
    if (!rail) return;
    const cardWidth = rail.firstElementChild?.clientWidth ?? 280;
    const idx = Math.min(
      pillars.length - 1,
      Math.max(0, Math.round(rail.scrollLeft / (cardWidth + 16)))
    );
    setActivePillarIdx(idx);
  };

  return (
    <section
      aria-labelledby="categories-heading"
      className="relative overflow-x-clip bg-ivory py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Editorial Section Header */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-5 md:flex-row md:items-end"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-7 bg-burgundy/55" aria-hidden="true" />
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-burgundy/85">
                Curated Architecture
              </p>
            </div>
            <h2
              id="categories-heading"
              className="mt-2.5 font-serif text-4xl leading-[1.06] text-charcoal sm:text-5xl lg:text-[54px]"
            >
              Shop by <span className="italic text-burgundy">Category</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 md:items-end md:text-right">
            <p className="max-w-md text-sm leading-relaxed text-charcoal/70">
              Three foundational maison pillars supported by targeted daily rituals across cleansing, brightening, barrier repair, sun defense, hair vitality, and cellular wellness.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-burgundy transition-colors hover:text-burgundy-dark"
            >
              <span>View Complete Archive</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>

        {/* Mobile Swipe Hint + Indicator */}
        <div className="mt-7 flex items-center justify-between md:hidden">
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-burgundy/75">
            0{activePillarIdx + 1} / 0{pillars.length} · Swipe Pillars
          </span>
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {pillars.map((p, i) => (
              <span
                key={p.slug}
                className={`h-1 rounded-full transition-all duration-300 ${
                  i === activePillarIdx
                    ? "w-6 bg-burgundy"
                    : "w-2 bg-burgundy/25"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Three Primary Maison Pillars: Horizontal Snap Peek on Mobile, Staggered 3-Col Gallery on Desktop */}
        <div
          ref={mobileRailRef}
          onScroll={handleMobileScroll}
          className="no-scrollbar mt-4 -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:mt-12 md:grid md:grid-cols-3 md:gap-7 md:overflow-visible md:px-0 md:pb-6 lg:gap-9"
        >
          {pillars.map((cat, idx) => (
            <motion.div
              key={cat.slug}
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0, y: 28 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.75,
                delay: idx * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`w-[78vw] max-w-[330px] shrink-0 snap-center md:w-auto md:max-w-none ${
                idx === 1 ? "md:translate-y-5" : ""
              }`}
            >
              <Link
                href={cat.href}
                className="group relative block aspect-[3/4] overflow-hidden bg-beige/45 shadow-[0_14px_34px_rgba(36,32,32,0.08)] transition-shadow duration-500 hover:shadow-[0_24px_48px_rgba(80,12,27,0.18)]"
              >
                {/* Photo with Smooth Curtain Zoom */}
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 768px) 78vw, 33vw"
                  loading="lazy"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />

                {/* Editorial Gradient Veil */}
                <div className="absolute inset-0 bg-gradient-to-t from-burgundy-dark/90 via-burgundy-dark/25 to-burgundy-dark/10 transition-opacity duration-500 group-hover:opacity-95" />

                {/* Subtle Luxury Sheen Sweep on Hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-champagne/18 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[260%]"
                />

                {/* Inner Architectural Frame on Hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 border border-champagne/0 transition-all duration-500 group-hover:inset-4 group-hover:border-champagne/35"
                />

                {/* Top Editorial Index */}
                <div className="absolute inset-x-5 top-5 flex items-center justify-between text-champagne/80 sm:inset-x-7 sm:top-6">
                  <span className="font-serif text-lg tracking-wider">
                    0{idx + 1}
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.22em] opacity-85 transition-opacity group-hover:opacity-100">
                    Maison Pillar
                  </span>
                </div>

                {/* Bottom Editorial Lockup */}
                <div className="absolute inset-x-0 bottom-0 p-5 text-champagne sm:p-7">
                  <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-champagne/80">
                    {cat.tagline}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-3">
                    <h3 className="font-serif text-3xl text-ivory transition-transform duration-300 group-hover:translate-x-1 sm:text-[34px]">
                      {cat.name}
                    </h3>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-champagne/40 bg-burgundy-dark/30 backdrop-blur-xs transition-all duration-300 group-hover:scale-105 group-hover:border-champagne group-hover:bg-champagne group-hover:text-burgundy-dark">
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-champagne/80 line-clamp-2">
                    {cat.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Six Targeted Ritual Categories */}
        <div className="mt-10 md:mt-16">
          <div className="mb-5 flex items-center justify-between">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-burgundy/80">
              Targeted Daily Rituals
            </p>
            <span className="hidden sm:inline text-[11px] uppercase tracking-[0.18em] text-charcoal/50">
              06 Curated Essentials
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
            {subCategories.map((cat, idx) => (
              <motion.div
                key={cat.slug}
                initial={
                  prefersReduced
                    ? false
                    : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReduced ? undefined : { y: -5 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              >
                <Link
                  href={cat.href}
                  className="group relative flex h-full flex-col overflow-hidden border border-beige bg-ivory p-2.5 sm:p-3 transition-colors duration-300 hover:border-burgundy/60 hover:bg-beige/25"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-beige/35">
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 16vw"
                      loading="lazy"
                      className="object-cover transition-transform duration-600 ease-out group-hover:scale-[1.07]"
                    />
                    <span className="absolute top-2.5 left-2.5 bg-ivory/90 px-2 py-0.5 text-[10px] font-medium tracking-[0.14em] text-burgundy backdrop-blur-xs">
                      0{idx + 4}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-1">
                    <span className="font-serif text-base sm:text-lg text-charcoal transition-colors group-hover:text-burgundy">
                      {cat.name}
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 text-charcoal/45 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-burgundy"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="mt-0.5 text-[11px] text-charcoal/55 line-clamp-1">
                    {cat.tagline}
                  </span>

                  {/* Expanding Bottom Hairline on Hover */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-burgundy transition-transform duration-500 ease-out group-hover:scale-x-100"
                  />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
