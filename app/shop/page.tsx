import React, { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogView } from "@/components/CatalogView";
import { RecentlyViewedSection } from "@/components/RecentlyViewedSection";

export const metadata: Metadata = {
  title: "Shop All Formulations",
  description:
    "Browse LOWKEY luxury skincare, clinical healthcare supplements, and quiet luxury beauty essentials.",
};

function CatalogFallback() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-12">
      <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div key={idx} className="space-y-3">
            <div className="aspect-[3/4] w-full animate-pulse bg-beige/60" />
            <div className="h-5 w-3/4 animate-pulse bg-beige/60" />
            <div className="h-4 w-1/2 animate-pulse bg-beige/50" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <>
      <section className="dark-surface bg-burgundy-dark py-16 text-champagne lg:py-22">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-champagne/75">
            Complete Maison Catalogue
          </p>
          <h1 className="mt-3 font-serif text-5xl leading-tight text-ivory sm:text-6xl">
            All Formulations
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-champagne/80 sm:text-base">
            Filter across all nine clinical skincare, longevity healthcare, hair care, and quiet beauty categories.
          </p>
        </div>
      </section>

      <Suspense fallback={<CatalogFallback />}>
        <CatalogView />
      </Suspense>

      <RecentlyViewedSection />
    </>
  );
}
