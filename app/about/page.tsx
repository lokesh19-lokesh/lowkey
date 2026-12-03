import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NewsletterSection } from "@/components/NewsletterSection";

export const metadata: Metadata = {
  title: "Our Story & Clinical Maison",
  description:
    "Discover the clinical heritage, apothecary craft, and ingredient transparency behind LOWKEY.",
};

const MILESTONES = [
  {
    year: "01 · Clinical Discipline",
    title: "Evidence Before Ornament",
    body: "Every active percentage is anchored to published dermatological efficacy ranges—never trace marketing percentages or irritating masking fragrances.",
  },
  {
    year: "02 · Apothecary Vessels",
    title: "UV-Filtered Burgundy Glass",
    body: "Delicate antioxidants like L-ascorbic acid and resveratrol degrade in clear plastic. Our custom deep-burgundy glass safeguards potency from first drop to final ritual.",
  },
  {
    year: "03 · Inner & Outer Harmony",
    title: "Skincare Meets Longevity Healthcare",
    body: "Skin radiance mirrors cellular health. By pairing topical ceramide repair with physician-guided omega and NAD+ complexes, LOWKEY treats beauty holistically.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="dark-surface bg-burgundy-dark py-20 text-champagne lg:py-28">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-champagne/75">
              About the Maison
            </p>
            <h1 className="mt-3 font-serif text-5xl leading-[1.05] text-ivory sm:text-6xl">
              Formulated in Quiet{" "}
              <span className="italic text-champagne">Conviction.</span>
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-champagne/85 sm:text-base">
              LOWKEY was created as an antidote to loud claims and over-complicated routines. Working alongside clinical dermatologists, pharmacologists, and botanical chemists, we design understated formulations that earn permanent space on your vanity and bedside table.
            </p>
            <div className="mt-8">
              <Link
                href="/shop"
                className="inline-flex h-12 items-center gap-2.5 bg-champagne px-8 text-xs font-medium uppercase tracking-[0.18em] text-burgundy-dark hover:bg-ivory"
              >
                <span>Explore the Collection</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-burgundy">
              <Image
                src="/images/brand-story-atelier.jpg"
                alt="LOWKEY ceramic apothecary vessel on honed travertine"
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-burgundy/80">
              Three Guiding Tenets
            </p>
            <h2 className="mt-2 font-serif text-4xl text-charcoal sm:text-5xl">
              The LOWKEY Formulation Charter
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {MILESTONES.map((item) => (
              <article
                key={item.year}
                className="border border-beige bg-beige/25 p-8"
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-burgundy">
                  {item.year}
                </p>
                <h3 className="mt-4 font-serif text-2xl text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
