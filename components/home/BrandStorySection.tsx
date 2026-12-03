"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ShieldCheck, Sparkles } from "lucide-react";
import { EditorialReveal } from "@/components/MotionPrimitives";
import { formatINR } from "@/data/products";

interface MaisonPillar {
  id: string;
  code: string;
  label: string;
  headline: string;
  detail: string;
  metric: string;
}

const MAISON_PILLARS: MaisonPillar[] = [
  {
    id: "clinical-purity",
    code: "01",
    label: "Clinical Purity",
    headline: "Peer-reviewed active concentrations without filler noise.",
    detail:
      "Every LOWKEY emulsion is compounded to hospital-grade dermal purity standards, omitting synthetic fragrance, drying alcohols, and silicone occlusives.",
    metric: "0% Filler Policy",
  },
  {
    id: "bio-availability",
    code: "02",
    label: "Bio-Availability",
    headline: "Biomimetic delivery engineered for cellular absorption.",
    detail:
      "Liposomal ceramides, stabilized L-ascorbic acid, and cold-processed botanical lipids mirror skin architecture so actives penetrate calmly without sensitization.",
    metric: "100% Skin-Identical",
  },
  {
    id: "slow-apothecary",
    code: "03",
    label: "Quiet Apothecary",
    headline: "Small-batch ultraviolet & ceramic preservation.",
    detail:
      "Formulations rest in weighted burgundy ceramic and UV amber glass vessels that shield delicate antioxidants from photodegradation.",
    metric: "Small-Batch Craft",
  },
];

export function BrandStorySection() {
  const [activePillarIndex, setActivePillarIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activePillar = MAISON_PILLARS[activePillarIndex] ?? MAISON_PILLARS[0];

  return (
    <section
      aria-labelledby="brand-story-heading"
      className="dark-surface relative overflow-hidden border-y border-champagne/15 bg-burgundy-dark py-16 text-champagne sm:py-20 lg:py-28"
    >
      {/* Ambient Radial Spotlight & Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,_rgba(246,232,204,0.12),_transparent_58%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_85%,_rgba(122,22,44,0.35),_transparent_50%)]"
      />

      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
        {/* Left: Editorial Storytelling & Interactive Atelier Pillars */}
        <EditorialReveal className="order-2 lg:order-1 lg:col-span-6">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-champagne/45" />
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-champagne/80">
              The Maison Story · Est. 2024
            </p>
          </div>

          <h2
            id="brand-story-heading"
            className="mt-3 font-serif text-4xl leading-[1.06] text-ivory sm:text-5xl lg:text-[54px]"
          >
            Born Between Clinical{" "}
            <span className="italic text-champagne">Precision</span> &amp; Quiet
            Ritual.
          </h2>

          <blockquote className="mt-6 rounded-2xl border border-champagne/15 bg-white/[0.04] px-5 py-4 backdrop-blur-sm sm:px-6 sm:py-5">
            <p className="border-l-2 border-champagne/50 pl-4 font-serif text-xl italic leading-snug text-ivory/95 sm:text-2xl">
              &ldquo;True luxury never shouts. It lives in the calm integrity of
              what touches your skin and enters your bloodstream.&rdquo;
            </p>
          </blockquote>

          {/* Interactive 3-Pillar Selector */}
          <div className="mt-7">
            <div
              role="tablist"
              aria-label="LOWKEY Maison pillars"
              className="grid grid-cols-3 gap-2 rounded-2xl border border-champagne/15 bg-white/[0.03] p-1.5"
            >
              {MAISON_PILLARS.map((pillar, index) => {
                const isSelected = index === activePillarIndex;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActivePillarIndex(index)}
                    className={`rounded-xl px-2.5 py-2.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne sm:px-3.5 ${
                      isSelected
                        ? "bg-champagne text-burgundy-dark shadow-sm"
                        : "text-champagne/75 hover:bg-white/[0.06] hover:text-ivory"
                    }`}
                  >
                    <span
                      className={`block text-[10px] font-semibold uppercase tracking-[0.18em] ${
                        isSelected ? "text-burgundy/80" : "text-champagne/50"
                      }`}
                    >
                      {pillar.code}
                    </span>
                    <span className="mt-0.5 block truncate font-serif text-sm font-medium sm:text-base">
                      {pillar.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 min-h-[112px] rounded-2xl border border-champagne/10 bg-white/[0.025] p-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePillar.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-serif text-lg text-ivory sm:text-xl">
                      {activePillar.headline}
                    </p>
                    <span className="inline-flex items-center gap-1 rounded-full border border-champagne/25 bg-champagne/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-champagne">
                      <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                      {activePillar.metric}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-champagne/80">
                    {activePillar.detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              href="/about"
              className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-champagne px-8 text-xs font-medium uppercase tracking-[0.18em] text-burgundy-dark shadow-[0_14px_32px_rgba(0,0,0,0.28)] transition-all hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-burgundy-dark"
            >
              <span>Read Our Story</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/shop"
              className="inline-flex h-12 items-center justify-center rounded-full border border-champagne/30 bg-white/[0.03] px-7 text-xs font-medium uppercase tracking-[0.18em] text-champagne transition-colors hover:border-champagne hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-burgundy-dark"
            >
              Explore Formulations
            </Link>
          </div>
        </EditorialReveal>

        {/* Right: Framed Architectural Arch Still Life */}
        <EditorialReveal
          delay={0.1}
          className="order-1 lg:order-2 lg:col-span-6 lg:pl-4"
        >
          <div className="relative mx-auto max-w-[540px] lg:max-w-none">
            {/* Subtle Background Architectural Halo Frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 hidden rounded-t-[200px] rounded-b-[32px] border border-champagne/15 lg:block"
            />

            <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-t-[150px] rounded-b-[26px] bg-burgundy shadow-[0_30px_70px_rgba(0,0,0,0.45)] ring-1 ring-champagne/25 sm:rounded-t-[190px]">
              <Image
                src="/images/featured/maison-story-v2.jpg"
                alt="LOWKEY Revitalizing Night Cream burgundy ceramic jar on natural travertine plinth and draped ivory linen"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              />

              {/* Subtle Bottom Dark Vignette for Card Legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-burgundy-dark/80 via-burgundy-dark/25 to-transparent"
              />

              {/* Inner Champagne Arch Line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-t-[140px] rounded-b-[18px] border border-white/40 sm:inset-4 sm:rounded-t-[178px]"
              />

              {/* Centered Top Crest Pill */}
              <div className="pointer-events-none absolute inset-x-0 top-6 flex justify-center sm:top-8">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/50 bg-[#FAF7F1]/90 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-burgundy shadow-sm backdrop-blur-md">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Atelier Reserve
                </span>
              </div>

              {/* Bottom Floating Vessel Spotlight */}
              <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
                <div className="flex flex-col gap-3 rounded-2xl border border-champagne/25 bg-[#26040B]/88 p-4 shadow-[0_18px_38px_rgba(0,0,0,0.35)] backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:p-5">
                  <div className="min-w-0">
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-champagne/75">
                      Signature Ceramic Vessel · 50 g
                    </p>
                    <p className="mt-0.5 truncate font-serif text-lg text-ivory sm:text-xl">
                      Revitalizing Night Cream Reserve
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center justify-between gap-3 border-t border-champagne/15 pt-2.5 sm:border-t-0 sm:pt-0">
                    <span className="font-serif text-base font-medium text-champagne sm:text-lg">
                      {formatINR(2890)}
                    </span>
                    <Link
                      href="/product/cellular-omega-nad-complex"
                      className="inline-flex items-center gap-1.5 rounded-full bg-champagne px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-burgundy-dark transition-colors hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                    >
                      <span>View</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
