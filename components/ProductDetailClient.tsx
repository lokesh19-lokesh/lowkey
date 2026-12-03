"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { Product, PRODUCTS, formatINR } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "./ProductCard";
import { RecentlyViewedSection } from "./RecentlyViewedSection";

export function ProductDetailClient({ product }: { product: Product }) {
  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
    isHydrated,
    recordView,
    openCartDrawer,
  } = useStore();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0]?.id ?? ""
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<
    "actives" | "ritual" | "ingredients"
  >("actives");

  useEffect(() => {
    recordView(product.id);
  }, [product.id, recordView]);

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ??
    product.variants[0];

  const wishlisted = isHydrated && isWishlisted(product.id);

  const relatedProducts = PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      (p.pillar === product.pillar || p.category === product.category)
  ).slice(0, 4);

  return (
    <>
      <section className="bg-ivory py-8 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.16em] text-charcoal/55"
          >
            <Link href="/" className="hover:text-burgundy">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link href="/shop" className="hover:text-burgundy">
              Shop
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link
              href={`/${product.pillar}`}
              className="hover:text-burgundy"
            >
              {product.pillar}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-burgundy">{product.name}</span>
          </nav>

          {/* Main Product Split */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            {/* Left: Interactive Image Gallery */}
            <div className="lg:col-span-6">
              <div className="flex flex-col-reverse gap-4 sm:flex-row">
                {/* Thumbnails */}
                <div
                  role="group"
                  aria-label="Product gallery views"
                  className="flex flex-row gap-3 sm:flex-col sm:w-20"
                >
                  {product.images.map((img, idx) => {
                    const isSelected = idx === activeImageIdx;
                    return (
                      <button
                        key={`${img}-${idx}`}
                        type="button"
                        onClick={() => setActiveImageIdx(idx)}
                        aria-label={`View image ${idx + 1} of ${product.name}`}
                        aria-pressed={isSelected}
                        className={`relative aspect-[3/4] w-16 sm:w-full overflow-hidden border transition-all ${
                          isSelected
                            ? "border-burgundy ring-1 ring-burgundy"
                            : "border-beige opacity-70 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={img}
                          alt={`${product.name} thumbnail ${idx + 1}`}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Main Showcase Frame */}
                <div className="relative aspect-[3/4] flex-1 overflow-hidden bg-beige/40">
                  <Image
                    src={product.images[activeImageIdx] ?? product.images[0]}
                    alt={product.name}
                    fill
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                  {product.badge && (
                    <span className="absolute top-4 left-4 bg-ivory/95 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-burgundy">
                      {product.badge}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Right: Formulation Details & Purchase Controls */}
            <div className="lg:col-span-6">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-burgundy">
                  {product.category.replace("-", " ")}
                </p>
                <div className="flex items-center gap-1.5 text-xs text-charcoal/75">
                  <Star
                    className="h-3.5 w-3.5 fill-burgundy text-burgundy"
                    aria-hidden="true"
                  />
                  <span className="font-medium">{product.rating.toFixed(1)}</span>
                  <span className="text-charcoal/50">
                    ({product.reviewCount} reviews)
                  </span>
                </div>
              </div>

              <h1 className="mt-3 font-serif text-4xl leading-tight text-charcoal sm:text-5xl">
                {product.name}
              </h1>
              <p className="mt-2 text-base text-charcoal/70">
                {product.subtitle}
              </p>

              <div className="mt-5 flex items-baseline gap-3 border-b border-beige pb-6">
                <span className="font-serif text-3xl text-burgundy">
                  {formatINR(activeVariant?.price ?? product.price)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-sm text-charcoal/45 line-through">
                    {formatINR(product.compareAtPrice)}
                  </span>
                )}
                <span className="ml-auto text-xs text-charcoal/60">
                  {activeVariant?.detail}
                </span>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-charcoal/80 sm:text-base">
                {product.shortDescription}
              </p>
              <p className="mt-3 text-sm italic text-charcoal/65">
                {product.editorialNotes}
              </p>

              {/* Variants */}
              <div className="mt-7">
                <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal/75">
                  Select Format / Shade
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {product.variants.map((variant) => {
                    const selected = variant.id === activeVariant?.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        aria-pressed={selected}
                        className={`inline-flex items-center gap-2.5 border px-4 py-2.5 text-xs transition-colors ${
                          selected
                            ? "border-burgundy bg-burgundy text-champagne"
                            : "border-beige bg-ivory text-charcoal hover:border-burgundy"
                        }`}
                      >
                        {variant.swatchColor && (
                          <span
                            className="h-3.5 w-3.5 rounded-full border border-charcoal/20"
                            style={{ backgroundColor: variant.swatchColor }}
                          />
                        )}
                        <span>{variant.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity & Cart Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <div className="inline-flex h-13 items-center border border-charcoal/20 bg-ivory">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="inline-flex h-full w-11 items-center justify-center text-charcoal hover:text-burgundy"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="w-10 text-center text-sm font-medium">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="inline-flex h-full w-11 items-center justify-center text-charcoal hover:text-burgundy"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addToCart(product, activeVariant?.id, quantity);
                    openCartDrawer();
                  }}
                  className="flex-1 min-w-[200px] h-13 bg-burgundy px-8 text-xs font-medium uppercase tracking-[0.18em] text-champagne transition-colors hover:bg-burgundy-dark"
                >
                  Add to Atelier Bag —{" "}
                  {formatINR((activeVariant?.price ?? product.price) * quantity)}
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id, product.name)}
                  aria-label={
                    wishlisted ? "Remove from wishlist" : "Save to wishlist"
                  }
                  aria-pressed={wishlisted}
                  className={`inline-flex h-13 w-13 items-center justify-center border transition-colors ${
                    wishlisted
                      ? "border-burgundy bg-burgundy text-champagne"
                      : "border-charcoal/20 text-charcoal hover:border-burgundy hover:text-burgundy"
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${wishlisted ? "fill-champagne" : ""}`}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {/* Trust Badges */}
              <div className="mt-6 grid grid-cols-1 gap-3 border-y border-beige py-5 sm:grid-cols-2">
                <div className="flex items-center gap-2.5 text-xs text-charcoal/75">
                  <ShieldCheck
                    className="h-4 w-4 shrink-0 text-burgundy"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>Dermatologist &amp; clinical purity verified</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-charcoal/75">
                  <Sparkles
                    className="h-4 w-4 shrink-0 text-burgundy"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>Complimentary express shipping over ₹4,999</span>
                </div>
              </div>

              {/* Clinical Metrics */}
              {product.clinicalMetrics.length > 0 && (
                <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {product.clinicalMetrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="border border-beige bg-beige/30 p-4"
                    >
                      <p className="font-serif text-3xl text-burgundy">
                        {metric.stat}
                      </p>
                      <p className="mt-1 text-xs leading-snug text-charcoal/70">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Formulation Tabs */}
              <div className="mt-9">
                <div
                  role="tablist"
                  aria-label="Formulation details"
                  className="flex border-b border-beige"
                >
                  {(
                    [
                      { id: "actives", label: "Key Actives" },
                      { id: "ritual", label: "Atelier Ritual" },
                      { id: "ingredients", label: "Full INCI" },
                    ] as const
                  ).map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative pb-3 pr-6 text-xs font-medium uppercase tracking-[0.16em] transition-colors ${
                          isActive
                            ? "text-burgundy after:absolute after:bottom-0 after:left-0 after:right-6 after:h-[1.5px] after:bg-burgundy"
                            : "text-charcoal/55 hover:text-charcoal"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <div role="tabpanel" className="pt-5">
                  {activeTab === "actives" && (
                    <ul className="space-y-4">
                      {product.keyActives.map((active) => (
                        <li
                          key={active.name}
                          className="border-b border-beige/70 pb-3.5 last:border-b-0"
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-serif text-lg text-charcoal">
                              {active.name}
                            </span>
                            <span className="text-xs font-medium uppercase tracking-[0.14em] text-burgundy">
                              {active.concentration}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-charcoal/70">
                            {active.benefit}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}

                  {activeTab === "ritual" && (
                    <ol className="space-y-3">
                      {product.ritualSteps.map((step, index) => (
                        <li
                          key={step}
                          className="flex items-start gap-3 text-sm text-charcoal/80"
                        >
                          <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-burgundy/10 text-[11px] font-medium text-burgundy">
                            {index + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  )}

                  {activeTab === "ingredients" && (
                    <p className="text-xs leading-relaxed text-charcoal/75">
                      {product.fullIngredients}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Client Reviews */}
          {product.reviews.length > 0 && (
            <section
              aria-labelledby="reviews-heading"
              className="mt-20 border-t border-beige pt-16"
            >
              <h2
                id="reviews-heading"
                className="font-serif text-3xl text-charcoal sm:text-4xl"
              >
                Verified Clientele Impressions
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                {product.reviews.map((rev) => (
                  <article
                    key={rev.id}
                    className="border border-beige bg-beige/25 p-6"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-burgundy">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-3.5 w-3.5 fill-burgundy"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="text-xs text-charcoal/55">
                        {rev.date}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-charcoal/85">
                      &ldquo;{rev.comment}&rdquo;
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-xs text-charcoal/60">
                      <Check
                        className="h-3.5 w-3.5 text-burgundy"
                        aria-hidden="true"
                      />
                      <span className="font-medium text-charcoal">
                        {rev.author}
                      </span>
                      <span>· {rev.location}</span>
                      <span>· {rev.skinType}</span>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      </section>

      {/* Related Rituals */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-beige bg-beige/25 py-16 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-burgundy/80">
              Complementary Pairings
            </p>
            <h2 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
              Complete Your Ritual
            </h2>
            <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        </section>
      )}

      <RecentlyViewedSection excludeId={product.id} />
    </>
  );
}
