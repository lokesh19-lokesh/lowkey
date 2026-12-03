"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 26,
        opacity: 0,
        duration: 0.95,
        stagger: 0.11,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      aria-label="LOWKEY Signature Campaign"
      className="dark-surface relative isolate overflow-hidden bg-burgundy-dark text-champagne"
    >
      {/* Full-width Editorial Background */}
      <div className="relative mx-auto min-h-[76svh] max-w-[1440px] lg:min-h-[82svh]">
        <div className="absolute inset-0 lg:left-[12%]">
          <Image
            src="/images/hero-editorial.jpg"
            alt="LOWKEY burgundy apothecary Vitamin C dropper and frosted champagne barrier cream resting on sunlit travertine stone"
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-right"
          />
          {/* Mobile readability scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-burgundy-dark via-burgundy-dark/70 to-burgundy-dark/25 lg:hidden" />
        </div>

        {/* Asymmetric Editorial Foreground */}
        <div className="relative z-10 flex min-h-[76svh] flex-col justify-end px-4 py-14 sm:px-8 lg:min-h-[82svh] lg:justify-center lg:px-12 lg:py-20">
          <div className="max-w-xl">
            <p className="hero-stagger text-[11px] font-medium uppercase tracking-[0.26em] text-champagne/80">
              Maison de Beauté & Santé · Collection 04
            </p>

            <h1 className="hero-stagger mt-4 font-serif text-5xl font-normal leading-[1.03] tracking-[-0.01em] text-champagne sm:text-6xl lg:text-7xl">
              Quiet Luxury for{" "}
              <span className="italic font-normal text-ivory">
                Skin, Vitality
              </span>{" "}
              &amp; Form.
            </h1>

            <p className="hero-stagger mt-6 max-w-md text-sm leading-relaxed text-champagne/85 sm:text-base">
              Bio-available skincare, physician-guided longevity healthcare, and breathable beauty rituals—bottled in UV-filtering burgundy glass.
            </p>

            <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/shop"
                className="inline-flex h-12 items-center gap-2.5 bg-champagne px-8 text-xs font-medium uppercase tracking-[0.18em] text-burgundy-dark transition-colors hover:bg-ivory"
              >
                <span>Shop Formulations</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/skincare"
                className="inline-flex h-12 items-center border border-champagne/40 px-7 text-xs font-medium uppercase tracking-[0.18em] text-champagne transition-colors hover:border-champagne hover:bg-champagne/10"
              >
                Explore Skincare
              </Link>
            </div>

            <div className="hero-stagger mt-12 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-champagne/15 pt-6 text-[11px] uppercase tracking-[0.18em] text-champagne/65">
              <span>15% Stabilized Vitamin C</span>
              <span>Biomimetic 5-Ceramides</span>
              <span>Dermatologist Verified</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
