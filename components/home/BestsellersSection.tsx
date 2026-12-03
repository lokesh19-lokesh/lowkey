import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import {
  EditorialReveal,
  EditorialStaggerGrid,
  EditorialStaggerItem,
} from "@/components/MotionPrimitives";

export function BestsellersSection() {
  const bestsellers = PRODUCTS.filter((p) => p.isBestseller).slice(0, 4);

  return (
    <section
      aria-labelledby="bestsellers-heading"
      className="border-t border-beige bg-ivory py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <EditorialReveal className="flex flex-col justify-between gap-5 border-b border-beige pb-8 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-7 bg-burgundy/55" aria-hidden="true" />
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-burgundy/85">
                House Icons · Client Favorites
              </p>
            </div>
            <h2
              id="bestsellers-heading"
              className="mt-2.5 font-serif text-4xl leading-tight text-charcoal sm:text-5xl"
            >
              Bestselling <span className="italic text-burgundy">Formulations</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2 sm:items-end sm:text-right">
            <p className="max-w-xs text-xs leading-relaxed text-charcoal/65">
              Clinically calibrated essentials crafted for Indian and global skin climates.
            </p>
            <Link
              href="/shop?sort=top-rated"
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-burgundy hover:underline underline-offset-4"
            >
              <span>Shop All Icons</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </EditorialReveal>

        <EditorialStaggerGrid className="mt-10 grid grid-cols-2 gap-3.5 sm:gap-5 lg:mt-12 lg:grid-cols-4 lg:gap-7">
          {bestsellers.map((product, idx) => (
            <EditorialStaggerItem key={product.id}>
              <ProductCard
                product={product}
                indexLabel={`0${idx + 1}`}
              />
            </EditorialStaggerItem>
          ))}
        </EditorialStaggerGrid>
      </div>
    </section>
  );
}
