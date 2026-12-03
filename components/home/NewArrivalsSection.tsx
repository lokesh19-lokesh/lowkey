import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { EditorialReveal, EditorialStaggerGrid, EditorialStaggerItem } from "@/components/MotionPrimitives";

export function NewArrivalsSection() {
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);

  return (
    <section
      aria-labelledby="new-arrivals-heading"
      className="bg-ivory py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <EditorialReveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-burgundy/80">
              Latest Atelier Releases
            </p>
            <h2
              id="new-arrivals-heading"
              className="mt-2 font-serif text-4xl leading-tight text-charcoal sm:text-5xl"
            >
              New Arrivals
            </h2>
          </div>
          <Link
            href="/shop?sort=newest"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-burgundy hover:underline underline-offset-4"
          >
            <span>Explore New Releases</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </EditorialReveal>

        <EditorialStaggerGrid className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
          {newArrivals.map((product) => (
            <EditorialStaggerItem key={product.id}>
              <ProductCard product={product} />
            </EditorialStaggerItem>
          ))}
        </EditorialStaggerGrid>
      </div>
    </section>
  );
}
