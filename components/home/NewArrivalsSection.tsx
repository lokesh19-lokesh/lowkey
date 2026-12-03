import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import {
  EditorialReveal,
  EditorialStaggerGrid,
  EditorialStaggerItem,
} from "@/components/MotionPrimitives";

export function NewArrivalsSection() {
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);

  return (
    <section
      aria-labelledby="new-arrivals-heading"
      className="border-t border-beige bg-gradient-to-b from-[#FAF7F1] via-[#F6EFE3]/45 to-[#FAF7F1] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <EditorialReveal className="flex flex-col justify-between gap-5 border-b border-beige pb-8 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span
                className="h-[1px] w-7 bg-burgundy/55"
                aria-hidden="true"
              />
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-burgundy/85">
                Latest Atelier Releases · Edition 2026
              </p>
            </div>
            <h2
              id="new-arrivals-heading"
              className="mt-2.5 font-serif text-4xl leading-tight text-charcoal sm:text-5xl"
            >
              New <span className="italic text-burgundy">Arrivals</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2.5 sm:items-end sm:text-right">
            <p className="max-w-xs text-xs leading-relaxed text-charcoal/65">
              Small-batch formulations freshly compounded across cleansing,
              nocturnal collagen, colour, and scalp care.
            </p>
            <Link
              href="/shop?sort=newest"
              className="inline-flex items-center gap-2 rounded-full border border-burgundy/25 bg-white/80 px-5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-burgundy shadow-xs transition-all hover:border-burgundy hover:bg-burgundy hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
            >
              <span>Explore New Releases</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </EditorialReveal>

        <EditorialStaggerGrid className="mt-10 grid grid-cols-2 gap-3.5 sm:gap-5 lg:mt-12 lg:grid-cols-4 lg:gap-7">
          {newArrivals.map((product, idx) => (
            <EditorialStaggerItem key={product.id}>
              <ProductCard
                product={product}
                indexLabel={`0${idx + 1}`}
              />
            </EditorialStaggerItem>
          ))}
        </EditorialStaggerGrid>

        {/* Quiet Editorial Atelier Standard Strip */}
        <EditorialReveal
          delay={0.12}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-2xl border border-burgundy/10 bg-white/65 px-5 py-4 text-center backdrop-blur-xs sm:justify-between"
        >
          <div className="flex items-center gap-2 text-xs text-charcoal/75">
            <Sparkles
              className="h-3.5 w-3.5 text-burgundy"
              aria-hidden="true"
            />
            <span>Freshly compounded in micro-batches of 500 vessels</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-[11px] font-medium uppercase tracking-[0.16em] text-burgundy/80">
            <span>Cold-Processed Actives</span>
            <span aria-hidden="true" className="text-charcoal/25">
              ·
            </span>
            <span>Complimentary Gift Wrap Over ₹4,999</span>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
