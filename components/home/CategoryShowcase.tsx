"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CATEGORIES, CategorySlug } from "@/data/categories";

interface ShowcaseCardMeta {
  image: string;
  theme: "light" | "dark";
  subtitle: string;
  highlights: string[];
}

const CARD_META: Record<CategorySlug, ShowcaseCardMeta> = {
  skincare: {
    image: "/images/categories/card-skincare-v4.jpg",
    theme: "light",
    subtitle: "Cellular Barrier Architecture",
    highlights: ["pH Balanced", "Ceramide Lock", "Daily Radiance"],
  },
  healthcare: {
    image: "/images/categories/card-healthcare-v4.jpg",
    theme: "light",
    subtitle: "Clinical Daily Precision",
    highlights: ["Pure Actives", "Bio-Available", "Lab Verified"],
  },
  beauty: {
    image: "/images/categories/card-beauty-v4.jpg",
    theme: "light",
    subtitle: "Quiet Luxury Colour",
    highlights: ["78% Serum Base", "Satin Finish", "Plant Pigments"],
  },
  "face-wash": {
    image: "/images/categories/card-face-wash-v4.jpg",
    theme: "light",
    subtitle: "Microbiome-Safe Purifiers",
    highlights: ["Sulfate-Free", "White Tea", "pH 5.2"],
  },
  "vitamin-c-serum": {
    image: "/images/categories/card-vitamin-c-v4.jpg",
    theme: "light",
    subtitle: "Stabilized Radiance Drops",
    highlights: ["15% L-Ascorbic", "Ferulic Ester", "UV Glass"],
  },
  moisturizers: {
    image: "/images/categories/card-moisturizers-v4.jpg",
    theme: "light",
    subtitle: "Deep Lipid Replenishment",
    highlights: ["5-Ceramides", "72h Hydration", "Squalane"],
  },
  sunscreen: {
    image: "/images/categories/card-face-wash-v4.jpg",
    theme: "light",
    subtitle: "Weightless Mineral Veil",
    highlights: ["SPF 50+ PA++++", "Zero White Cast", "Ectoin"],
  },
  "hair-care": {
    image: "/images/categories/card-healthcare-v4.jpg",
    theme: "light",
    subtitle: "Follicle & Strand Elixirs",
    highlights: ["3% Redensyl", "Rosemary CO2", "Mirror Gloss"],
  },
  wellness: {
    image: "/images/categories/card-moisturizers-v4.jpg",
    theme: "light",
    subtitle: "Inner-to-Outer Rituals",
    highlights: ["KSM-66", "Marine Peptides", "Zero Fillers"],
  },
};

export function CategoryShowcase() {
  const prefersReduced = useReducedMotion();
  const [desktopOffset, setDesktopOffset] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const mobileRailRef = useRef<HTMLDivElement>(null);
  const [mobileIdx, setMobileIdx] = useState(0);

  const total = CATEGORIES.length;
  const maxDesktopOffset = total - 3; // 9 categories -> offsets 0..6 (or page by 3)

  const handleDesktopPrev = () => {
    setDirection(-1);
    setDesktopOffset((prev) => (prev <= 0 ? maxDesktopOffset : Math.max(0, prev - 3)));
  };

  const handleDesktopNext = () => {
    setDirection(1);
    setDesktopOffset((prev) => (prev >= maxDesktopOffset ? 0 : Math.min(maxDesktopOffset, prev + 3)));
  };

  const scrollMobileBy = (delta: number) => {
    const rail = mobileRailRef.current;
    if (!rail) return;
    const cardW = rail.firstElementChild?.clientWidth ?? 300;
    rail.scrollBy({
      left: delta * (cardW + 16),
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  const handleMobileScroll = () => {
    const rail = mobileRailRef.current;
    if (!rail) return;
    const cardW = rail.firstElementChild?.clientWidth ?? 300;
    const nextIdx = Math.min(
      total - 1,
      Math.max(0, Math.round(rail.scrollLeft / (cardW + 16)))
    );
    setMobileIdx(nextIdx);
  };

  const visibleDesktopCards = CATEGORIES.slice(desktopOffset, desktopOffset + 3);
  const activePage = Math.floor(desktopOffset / 3);
  const totalPages = Math.ceil(total / 3);

  return (
    <section
      aria-labelledby="categories-heading"
      className="relative overflow-x-clip bg-ivory py-16 sm:py-20 lg:py-26"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Header Row */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-burgundy/80">
              Curated Architecture
            </p>
            <h2
              id="categories-heading"
              className="mt-2 font-serif text-4xl leading-tight text-charcoal sm:text-5xl"
            >
              Shop by <span className="italic text-burgundy">Category</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 md:justify-end">
            <p className="max-w-sm text-sm text-charcoal/70 md:text-right">
              Explore all nine clinical skincare, healthcare, and quiet beauty collections.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-burgundy hover:underline underline-offset-4"
            >
              <span>Shop All</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>

        {/* DESKTOP: 3-Column Showcase Slider with Floating Left/Right Circular Arrows */}
        <div className="relative mt-10 hidden md:block">
          {/* Left Floating Arrow */}
          <button
            type="button"
            onClick={handleDesktopPrev}
            aria-label="Previous categories"
            className="absolute top-1/2 -left-5 z-30 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-beige bg-ivory text-charcoal shadow-[0_10px_28px_rgba(36,32,32,0.14)] transition-all hover:scale-105 hover:border-burgundy hover:bg-burgundy hover:text-champagne"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
          </button>

          {/* Right Floating Arrow */}
          <button
            type="button"
            onClick={handleDesktopNext}
            aria-label="Next categories"
            className="absolute top-1/2 -right-5 z-30 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-beige bg-ivory text-charcoal shadow-[0_10px_28px_rgba(36,32,32,0.14)] transition-all hover:scale-105 hover:border-burgundy hover:bg-burgundy hover:text-champagne"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
          </button>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={desktopOffset}
              custom={direction}
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0, x: direction * 48 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                prefersReduced
                  ? undefined
                  : { opacity: 0, x: direction * -48 }
              }
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-3 gap-5 lg:gap-6"
            >
              {visibleDesktopCards.map((cat) => {
                const meta = CARD_META[cat.slug];
                const isDark = meta.theme === "dark";
                return (
                  <Link
                    key={cat.slug}
                    href={cat.href}
                    className="group relative block aspect-[4/5] overflow-hidden rounded-2xl border border-beige/70 bg-beige/40 shadow-[0_14px_36px_rgba(36,32,32,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_52px_rgba(80,12,27,0.16)]"
                  >
                    {/* Studio Multi-Product Plinth Image */}
                    <Image
                      src={meta.image}
                      alt={cat.name}
                      fill
                      sizes="33vw"
                      loading="lazy"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />

                    {/* Subtle Top & Bottom Readability Scrims */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b ${
                        isDark
                          ? "from-burgundy-dark/75 via-burgundy-dark/25 to-transparent"
                          : "from-ivory/70 via-ivory/20 to-transparent"
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t ${
                        isDark
                          ? "from-burgundy-dark/80 via-burgundy-dark/30 to-transparent"
                          : "from-charcoal/35 via-charcoal/10 to-transparent"
                      }`}
                    />

                    {/* Top Centered Brand + Large Category Title (matching reference pic) */}
                    <div className="relative z-10 px-6 pt-7 text-center">
                      <span
                        className={`block text-[10px] font-medium uppercase tracking-[0.28em] ${
                          isDark ? "text-champagne/80" : "text-burgundy/75"
                        }`}
                      >
                        LOWKEY
                      </span>
                      <h3
                        className={`mt-1 font-serif text-4xl font-medium leading-none tracking-tight lg:text-[44px] ${
                          isDark ? "text-champagne" : "text-burgundy-dark"
                        }`}
                      >
                        {cat.name}
                      </h3>
                      <p
                        className={`mt-1.5 text-[11px] font-medium uppercase tracking-[0.16em] ${
                          isDark ? "text-champagne/75" : "text-charcoal/70"
                        }`}
                      >
                        {meta.subtitle}
                      </p>
                    </div>

                    {/* Bottom Controls: Shop Now Pill + Subtle Highlights */}
                    <div className="absolute inset-x-5 bottom-5 z-10 flex items-end justify-between gap-3">
                      <span className="inline-flex h-10 items-center justify-center rounded-full bg-ivory px-6 text-xs font-semibold tracking-[0.06em] text-charcoal shadow-[0_6px_18px_rgba(20,10,12,0.18)] transition-all duration-300 group-hover:bg-burgundy group-hover:text-champagne">
                        Shop Now
                      </span>

                      <div className="hidden xl:flex items-center gap-1.5">
                        {meta.highlights.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className={`rounded-full px-2.5 py-1 text-[10px] font-medium backdrop-blur-sm ${
                              isDark
                                ? "bg-burgundy-dark/65 text-champagne/90 border border-champagne/20"
                                : "bg-ivory/85 text-charcoal/85 border border-beige"
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {/* Desktop Page Dots */}
          <div className="mt-7 flex items-center justify-center gap-2.5">
            {Array.from({ length: totalPages }).map((_, pageIdx) => {
              const isCurrent = pageIdx === activePage;
              return (
                <button
                  key={pageIdx}
                  type="button"
                  onClick={() => {
                    setDirection(pageIdx > activePage ? 1 : -1);
                    setDesktopOffset(Math.min(maxDesktopOffset, pageIdx * 3));
                  }}
                  aria-label={`Show category group ${pageIdx + 1} of ${totalPages}`}
                  aria-current={isCurrent ? "true" : undefined}
                  className="inline-flex h-6 items-center justify-center px-1"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      isCurrent
                        ? "w-8 bg-burgundy"
                        : "w-2 bg-burgundy/25 hover:bg-burgundy/55"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* MOBILE: Touch-Swipe Carousel with Working Arrows + Peek */}
        <div className="relative mt-7 md:hidden">
          <div
            ref={mobileRailRef}
            onScroll={handleMobileScroll}
            className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2"
          >
            {CATEGORIES.map((cat) => {
              const meta = CARD_META[cat.slug];
              const isDark = meta.theme === "dark";
              return (
                <Link
                  key={cat.slug}
                  href={cat.href}
                  className="group relative block aspect-[4/5] w-[82vw] max-w-[340px] shrink-0 snap-center overflow-hidden rounded-2xl border border-beige/70 bg-beige/40 shadow-[0_12px_28px_rgba(36,32,32,0.08)]"
                >
                  <Image
                    src={meta.image}
                    alt={cat.name}
                    fill
                    sizes="82vw"
                    loading="lazy"
                    className="object-cover"
                  />

                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b ${
                      isDark
                        ? "from-burgundy-dark/75 via-burgundy-dark/25 to-transparent"
                        : "from-ivory/70 via-ivory/20 to-transparent"
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t ${
                      isDark
                        ? "from-burgundy-dark/80 via-burgundy-dark/25 to-transparent"
                        : "from-charcoal/35 via-charcoal/10 to-transparent"
                    }`}
                  />

                  <div className="relative z-10 px-5 pt-6 text-center">
                    <span
                      className={`block text-[10px] font-medium uppercase tracking-[0.26em] ${
                        isDark ? "text-champagne/80" : "text-burgundy/75"
                      }`}
                    >
                      LOWKEY
                    </span>
                    <h3
                      className={`mt-1 font-serif text-3xl font-medium leading-none ${
                        isDark ? "text-champagne" : "text-burgundy-dark"
                      }`}
                    >
                      {cat.name}
                    </h3>
                    <p
                      className={`mt-1 text-[10px] font-medium uppercase tracking-[0.14em] ${
                        isDark ? "text-champagne/75" : "text-charcoal/70"
                      }`}
                    >
                      {meta.subtitle}
                    </p>
                  </div>

                  <div className="absolute inset-x-4 bottom-4 z-10 flex items-center justify-between">
                    <span className="inline-flex h-9 items-center justify-center rounded-full bg-ivory px-5 text-xs font-semibold text-charcoal shadow-md">
                      Shop Now
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Mobile Controls Bar */}
          <div className="mt-4 flex items-center justify-between">
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-burgundy/75">
              0{mobileIdx + 1} / 0{total}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollMobileBy(-1)}
                aria-label="Previous category"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-beige bg-ivory text-charcoal shadow-sm active:scale-95"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollMobileBy(1)}
                aria-label="Next category"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-beige bg-ivory text-charcoal shadow-sm active:scale-95"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
