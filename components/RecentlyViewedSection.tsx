"use client";

import React from "react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS, Product } from "@/data/products";
import { ProductCard } from "./ProductCard";

export function RecentlyViewedSection({
  excludeId,
  title = "Recently Viewed Rituals",
}: {
  excludeId?: string;
  title?: string;
}) {
  const { recentlyViewed, isHydrated } = useStore();

  if (!isHydrated) return null;

  const viewedProducts = recentlyViewed
    .filter((id) => id !== excludeId)
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p))
    .slice(0, 4);

  if (viewedProducts.length === 0) return null;

  return (
    <section className="border-t border-beige bg-ivory py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-burgundy/80">
              Your Atelier History
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-charcoal">
              {title}
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
          {viewedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
