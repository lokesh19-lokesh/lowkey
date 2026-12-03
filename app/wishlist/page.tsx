"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS, Product } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist, isHydrated } = useStore();

  const savedProducts = wishlist
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  return (
    <section className="bg-ivory py-14 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-burgundy/80">
          Saved Collection
        </p>
        <h1 className="mt-2 font-serif text-4xl text-charcoal sm:text-5xl">
          Your Wishlist ({isHydrated ? savedProducts.length : 0})
        </h1>

        {!isHydrated ? (
          <div className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-[3/4] animate-pulse bg-beige/50" />
            ))}
          </div>
        ) : savedProducts.length === 0 ? (
          <div className="mt-12 border border-beige bg-beige/25 px-6 py-20 text-center">
            <Heart
              className="mx-auto h-10 w-10 text-burgundy/60"
              strokeWidth={1.3}
              aria-hidden="true"
            />
            <h2 className="mt-4 font-serif text-3xl text-charcoal">
              No rituals saved yet
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-charcoal/65">
              Tap the heart icon on any formulation to curate your bespoke daily skincare and healthcare regimen.
            </p>
            <Link
              href="/shop"
              className="mt-7 inline-flex h-12 items-center gap-2 bg-burgundy px-8 text-xs font-medium uppercase tracking-[0.18em] text-champagne hover:bg-burgundy-dark"
            >
              <span>Browse Formulations</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-8">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
