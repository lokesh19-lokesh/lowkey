"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { EditorialReveal } from "@/components/MotionPrimitives";
import { formatINR } from "@/data/products";

interface RitualStep {
  id: string;
  step: string;
  timing: string;
  title: string;
  actives: string;
  benefit: string;
  price: number;
  slug: string;
}

const RITUAL_STEPS: RitualStep[] = [
  {
    id: "step-01",
    step: "01",
    timing: "AM · Cleanse & Prep",
    title: "Silk Amino Purifying Gel Wash",
    actives: "Silk Amino Acids · Fermented White Tea · pH 5.2",
    benefit:
      "Dissolves mineral UV filters and urban micro-particulates while preserving your lipid acid mantle.",
    price: 1450,
    slug: "silk-amino-purifying-wash",
  },
  {
    id: "step-02",
    step: "02",
    timing: "AM · Brighten & Shield",
    title: "Aurelia 15% Vitamin C Elixir",
    actives: "15% Pure L-Ascorbic Acid · Botanical Ferulic Complex",
    benefit:
      "Neutralizes oxidative stress and visibly refines uneven tone in stabilized UV burgundy glass.",
    price: 2450,
    slug: "aurelia-vitamin-c-elixir",
  },
  {
    id: "step-03",
    step: "03",
    timing: "AM / PM · Seal & Cushion",
    title: "Hydrating Barrier Face Cream",
    actives: "Biomimetic Ceramides NP/AP/EOP · Olive Squalane",
    benefit:
      "Locks in 72-hour cellular hydration with a weightless whipped emulsion that calms sensitized skin.",
    price: 2290,
    slug: "velvet-ceramide-barrier-cream",
  },
  {
    id: "step-04",
    step: "04",
    timing: "PM · Nocturnal Repair",
    title: "Revitalizing Night Cream Reserve",
    actives: "Overnight Peptide Complex · Deep Lipid Ceramides",
    benefit:
      "Supports overnight barrier recovery and bounce while you sleep inside its signature burgundy ceramic jar.",
    price: 2890,
    slug: "cellular-omega-nad-complex",
  },
];

const CLINICAL_METRICS = [
  { value: "98%", label: "Reported calmer, luminous tone" },
  { value: "72H", label: "Sustained barrier hydration" },
  { value: "pH 5.2", label: "Microbiome-balanced system" },
];

export function FeaturedSkincareSection() {
  const [activeIndex, setActiveIndex] = useState(1);
  const prefersReducedMotion = useReducedMotion();
  const activeStep = RITUAL_STEPS[activeIndex] ?? RITUAL_STEPS[0];

  return (
    <section
      aria-labelledby="featured-skincare-heading"
      className="relative overflow-hidden border-t border-beige bg-gradient-to-b from-[#FAF7F1] via-[#F3E9D8]/55 to-[#FAF7F1] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
        {/* Left: Branded Still-Life Showcase */}
        <EditorialReveal className="lg:col-span-6">
          <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[26px] bg-[#EFE5D4] shadow-[0_26px_64px_rgba(58,7,18,0.12)] ring-1 ring-burgundy/10">
            <Image
              src="/images/featured/ritual-collection-v2.jpg"
              alt="LOWKEY Featured Skincare Collection vessels including Vitamin C Face Serum, Hydrating Face Cream, and Revitalizing Night Cream on staggered stone plinths"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              loading="lazy"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />

            {/* Architectural Inner Frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-[20px] border border-white/45 sm:inset-4"
            />

            {/* Top Floating Editorial Tags */}
            <div className="pointer-events-none absolute inset-x-5 top-5 flex items-center justify-between gap-2 sm:inset-x-7 sm:top-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-burgundy shadow-sm backdrop-blur-md">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Collection 04
              </span>
              <span className="rounded-full bg-burgundy/90 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-champagne shadow-sm backdrop-blur-md">
                AM · PM Protocol
              </span>
            </div>

            {/* Bottom Synced Active-Step Glass Spotlight Card */}
            <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
              <div className="rounded-2xl border border-white/60 bg-[#FAF7F1]/92 p-4 shadow-[0_18px_40px_rgba(36,32,32,0.14)] backdrop-blur-md sm:p-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy">
                          Step {activeStep.step}
                        </span>
                        <span aria-hidden="true" className="text-charcoal/25">
                          ·
                        </span>
                        <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-charcoal/60">
                          {activeStep.timing}
                        </span>
                      </div>
                      <p className="mt-1 truncate font-serif text-lg text-charcoal sm:text-xl">
                        {activeStep.title}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-charcoal/65">
                        {activeStep.actives}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center justify-between gap-3 border-t border-charcoal/10 pt-2.5 sm:border-t-0 sm:pt-0">
                      <span className="font-serif text-base font-medium text-burgundy sm:text-lg">
                        {formatINR(activeStep.price)}
                      </span>
                      <Link
                        href={`/product/${activeStep.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-burgundy px-4 py-2 text-[10px] font-medium uppercase tracking-[0.16em] text-champagne transition-colors hover:bg-burgundy-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy focus-visible:ring-offset-2"
                      >
                        <span>View</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </EditorialReveal>

        {/* Right: Interactive Protocol Selector & Narrative */}
        <EditorialReveal delay={0.08} className="lg:col-span-6 lg:pl-4">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-burgundy/40" />
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-burgundy/85">
              Featured Skincare Collection
            </p>
          </div>

          <h2
            id="featured-skincare-heading"
            className="mt-3 font-serif text-4xl leading-[1.06] text-charcoal sm:text-5xl lg:text-[54px]"
          >
            The Cellular Barrier{" "}
            <span className="italic text-burgundy">Architecture</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-charcoal/75 sm:mt-5 sm:text-base">
            Engineered to restore skin resilience rather than overwhelm it. Select
            each stage below to inspect how stabilized antioxidants, biomimetic
            ceramides, and nocturnal peptides layer in calibrated harmony.
          </p>

          {/* Interactive 4-Step Protocol */}
          <div
            role="list"
            aria-label="Four-step cellular barrier ritual"
            className="mt-7 space-y-2.5"
          >
            {RITUAL_STEPS.map((step, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={step.id}
                  role="listitem"
                  className={`rounded-2xl border transition-all duration-300 ${
                    isActive
                      ? "border-burgundy/25 bg-white shadow-[0_14px_34px_rgba(80,12,27,0.08)]"
                      : "border-charcoal/10 bg-white/55 hover:border-burgundy/20 hover:bg-white/85"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => setActiveIndex(index)}
                    className="flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy sm:px-5 sm:py-4"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-medium transition-colors ${
                          isActive
                            ? "bg-burgundy text-champagne"
                            : "bg-beige text-charcoal/75"
                        }`}
                      >
                        {step.step}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-serif text-lg text-charcoal sm:text-[19px]">
                          {step.title}
                        </p>
                        <p className="text-[11px] uppercase tracking-[0.16em] text-charcoal/55">
                          {step.timing}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span className="hidden text-xs font-medium text-burgundy sm:inline">
                        {formatINR(step.price)}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-6 w-6 items-center justify-center rounded-full border text-xs transition-transform duration-300 ${
                          isActive
                            ? "rotate-45 border-burgundy/30 bg-burgundy/5 text-burgundy"
                            : "border-charcoal/15 text-charcoal/55"
                        }`}
                      >
                        +
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={
                          prefersReducedMotion
                            ? false
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          prefersReducedMotion
                            ? undefined
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.24, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-charcoal/8 px-4 pb-4 pt-3 sm:px-5 sm:pl-[66px]">
                          <p className="text-xs font-medium uppercase tracking-[0.12em] text-burgundy/85">
                            {step.actives}
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-charcoal/75">
                            {step.benefit}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Clinical Metrics Bar */}
          <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl border border-burgundy/10 bg-white/75 p-4 backdrop-blur-sm sm:gap-4 sm:px-6 sm:py-4">
            {CLINICAL_METRICS.map((metric) => (
              <div key={metric.label} className="min-w-0">
                <p className="font-serif text-xl text-burgundy sm:text-2xl">
                  {metric.value}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-charcoal/65">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          {/* Luxury Pill CTAs */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              href="/product/complete-atelier-barrier-ritual"
              className="inline-flex h-12 items-center justify-center gap-3 rounded-full bg-burgundy px-7 text-xs font-medium uppercase tracking-[0.18em] text-champagne shadow-[0_12px_28px_rgba(80,12,27,0.2)] transition-all hover:bg-burgundy-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy focus-visible:ring-offset-2"
            >
              <span>Shop the Trio · {formatINR(6450)}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/skincare"
              className="inline-flex h-12 items-center justify-center rounded-full border border-charcoal/25 bg-white/60 px-7 text-xs font-medium uppercase tracking-[0.18em] text-charcoal transition-colors hover:border-burgundy hover:bg-white hover:text-burgundy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy focus-visible:ring-offset-2"
            >
              View All Skincare
            </Link>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
